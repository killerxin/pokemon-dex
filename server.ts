/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import pokemon from 'pokemon';
import { POKEMON_LIST, CHINESE_NAME_OVERRIDES } from './src/data/pokemon';

// Load environment variables
dotenv.config();

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
} else {
  console.warn('⚠️ GEMINI_API_KEY is not configured in environment variables.');
}

// Circuit breaker for Gemini API
let geminiCoolDownUntil = 0;

function isGeminiAvailable(): boolean {
  if (!ai) return false;
  if (Date.now() < geminiCoolDownUntil) {
    return false; // Skip Gemini temporarily to avoid slow failing requests
  }
  return true;
}

function handleGeminiError(err: any) {
  const errMsg = err?.message || String(err);
  if (errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED') || errMsg.includes('quota') || errMsg.includes('Quota')) {
    console.warn('⚠️ Gemini API Quota exceeded. Cooling down for 60 seconds.');
    geminiCoolDownUntil = Date.now() + 60 * 1000; // 1 minute cool down
  } else if (errMsg.includes('503') || errMsg.includes('UNAVAILABLE') || errMsg.includes('high demand') || errMsg.includes('ECONNRESET') || errMsg.includes('fetch failed')) {
    console.warn('⚠️ Gemini API Service unavailable (503 / ECONNRESET / fetch failed). Cooling down for 30 seconds.');
    geminiCoolDownUntil = Date.now() + 30 * 1000; // 30 seconds cool down
  }
}

async function generateContentWithRetry(params: any, maxRetries = 3): Promise<any> {
  if (!ai) {
    throw new Error('Gemini API is not configured.');
  }
  if (!isGeminiAvailable()) {
    throw new Error('Gemini API is currently cooling down due to rate limit or service unavailability.');
  }

  let delay = 1000; // start with 1s delay
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent(params);
      return response;
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      console.warn(`[Gemini API] Attempt ${attempt}/${maxRetries} failed:`, errMsg);

      // If it's a client error like invalid API key, incorrect schema, or bad parameters, do not retry
      const isClientError = errMsg.includes('400') || errMsg.includes('INVALID_ARGUMENT') || errMsg.includes('API key not valid');
      if (isClientError && !errMsg.includes('quota') && !errMsg.includes('Quota')) {
        handleGeminiError(err);
        throw err;
      }

      // Check if we have reached the max retries or if it's not a retryable error
      if (attempt === maxRetries) {
        handleGeminiError(err);
        throw err;
      }

      // Wait with exponential backoff before retrying
      console.log(`[Gemini API] Waiting ${delay}ms before retrying...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      delay *= 2; // exponential backoff
    }
  }
}

// File-based translation cache to prevent repetitive Gemini API requests and avoid rate limits (429)
const CACHE_FILE_PATH = path.join(process.cwd(), 'card_translation_cache.json');
let translationCache: { [key: string]: any } = {};

try {
  if (fs.existsSync(CACHE_FILE_PATH)) {
    const data = fs.readFileSync(CACHE_FILE_PATH, 'utf-8');
    translationCache = JSON.parse(data);
    console.log(`[Cache] Loaded ${Object.keys(translationCache).length} cached translations from disk.`);
  } else {
    fs.writeFileSync(CACHE_FILE_PATH, '{}', 'utf-8');
  }
} catch (err) {
  console.error('Failed to load card translation cache:', err);
}

// Persist translation cache to disk
function saveTranslationCache() {
  try {
    fs.writeFile(CACHE_FILE_PATH, JSON.stringify(translationCache, null, 2), 'utf-8', (err) => {
      if (err) {
        console.error('Failed to write card translation cache to disk:', err);
      }
    });
  } catch (err) {
    console.error('Failed to save translation cache:', err);
  }
}

async function startServer() {
  const app = express();
  // Respect the platform-injected PORT (CodeBuddy App / CloudBase / most PaaS
  // inject process.env.PORT); fall back to 3000 for local & sandbox use.
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // API Route - Health Check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', hasGeminiKey: !!ai });
  });

  // Helper function to map setCode to Region
  function getCardRegion(setCode: string): 'CS' | 'TC' | 'JA' | 'EN' {
    const code = setCode.toUpperCase();
    
    // Simplified Chinese
    if (code.startsWith('CS') || code.startsWith('MD') || code.startsWith('SC') || code.startsWith('CN')) {
      return 'CS';
    }
    
    // Traditional Chinese
    if (code.startsWith('F') || code.startsWith('AC') || code.startsWith('AS') || code.startsWith('T') || code.startsWith('SV-T') || code.startsWith('SV-F') || code.startsWith('TW') || code.startsWith('HK')) {
      return 'TC';
    }
    
    // English
    if (code.startsWith('EN') || code.startsWith('PR') || code.startsWith('BS') || code.startsWith('SWSH') || code.startsWith('SCVI') || code.startsWith('XY-EN')) {
      return 'EN';
    }
    
    // Japanese as default/fallback (starts with S, SV, SM, XY, BW, CP, etc.)
    return 'JA';
  }

  // Simplified to Traditional Chinese converter
  function convertToTC(str: string): string {
    if (!str) return '';
    const S2T_DICT: { [key: string]: string } = {
      '体': '體', '个': '個', '关': '關', '叶': '葉', '龙': '龍', '无': '無', '闪': '閃', '击': '擊',
      '伤': '傷', '对': '對', '选': '選', '择': '擇', '张': '張', '卡': '卡', '牌': '牌', '从': '從',
      '丢': '丟', '弃': '棄', '区': '區', '放': '放', '回': '回', '群': '群', '发': '發', '动': '動',
      '特': '特', '战': '戰', '斗': '鬥', '场': '場', '备': '備', '只': '隻', '宝': '寶', '梦': '夢',
      '属': '屬', '能': '能', '量': '量', '电': '電', '风': '風', '钢': '鋼', '飞': '飛', '行': '行',
      '虫': '蟲', '币': '幣', '为': '為', '复': '復', '恢': '恢', '治': '治', '愈': '癒', '状态': '狀態',
      '异常': '異常', '麻痹': '麻痺', '气': '氣', '绝': '絕', '两': '兩', '万': '萬', '亿': '億',
      '号': '號', '数': '數', '据': '據', '双': '雙', '极': '極', '进': '進', '化': '化', '则': '則',
      '条': '條', '标': '標', '准': '準', '赛': '賽', '强': '強', '计': '計', '算': '算', '后': '後',
      '开': '開', '结': '結', '束': '束', '时': '時', '间': '間', '将': '將', '这': '這', '种': '種',
      '给': '給', '予': '予', '说': '說', '谁': '誰', '话': '話', '记': '記', '设': '設', '试': '試',
      '诚': '誠', '该': '該', '详': '詳', '语': '語', '误': '誤', '调': '調', '谈': '談',
      '谊': '誼', '谋': '謀', '谍': '諜', '谎': '謊', '谜': '謎', '谦': '謙', '谨': '謹', '谬': '謬',
      '谱': '譜', '识': '識', '谭': '譚', '赞': '贊', '赠': '贈', '赢': '贏', '贝': '貝', '贞': '貞',
      '负': '負', '贡': '貢', '财': '財', '责': '責', '贤': '賢', '账': '賬', '货': '貨', '质': '質',
      '贩': '販', '贪': '貪', '贫': '貧', '贬': '貶', '购': '購', '贮': '貯', '贯': '貫', '贴': '貼',
      '贵': '貴', '贷': '貸', '贸': '貿', '费': '費', '贺': '賀', '贼': '賊', '贾': '賈', '贿': '賄',
      '赁': '賃', '络': '賂', '赃': '贓', '资': '資', '赅': '賅', '赈': '賑', '赉': '賚', '赊': '賒',
      '赋': '賦', '赌': '賭', '赎': '贖', '赏': '賞', '赐': '賜', '赔': '賠', '赖': '賴', '赘': '贅',
      '赚': '賺', '赜': '賾', '赝': '贗', '赡': '贍', '车': '車', '轨': '軌', '轩': '軒', '转': '轉',
      '轮': '輪', '软': '軟', '轰': '轟', '轴': '軸', '轻': '輕', '载': '載', '轿': '轎', '较': '較',
      '辅': '輔', '辆': '輛', '辈': '輩', '辉': '輝', '辐': '輻', '辑': '輯', '输': '輸', '辖': '轄',
      '辗': '輾', '辕': '轅', '边': '邊', '过': '過', '达': '達', '迈': '邁', '运': '運', '还': '還',
      '违': '違', '连': '連', '迟': '遲', '迹': '跡', '适': '適', '逊': '遜', '递': '遞', '逻': '邏',
      '遗': '遺', '遥': '遙', '邓': '鄧', '郑': '鄭', '郸': '鄲', '郦': '酈', '邝': '鄺',
      '金': '金', '针': '針', '钉': '釘', '钓': '釣', '钗': '釵', '钟': '鐘', '铁': '鐵', '扣': '扣',
      '钥': '鑰', '钻': '鑽', '铃': '鈴', '铜': '銅', '银': '銀', '铬': '鉻', '铝': '鋁', '锋': '鋒',
      '铺': '鋪', '锁': '鎖', '链': '鏈', '锣': '鑼', '锄': '鋤', '锅': '鍋', '锯': '鋸', '销': '銷',
      '锈': '鏽', '锚': '錨', '锥': '錐', '铲': '鏟', '镶': '鑲', '门': '門', '闭': '閉',
      '闯': '闖', '问': '問', '闰': '閏', '闲': '閒', '闵': '閔', '闷': '悶', '闸': '閘',
      '闹': '鬧', '闺': '閨', '闻': '聞', '阅': '閱', '阐': '闡', '阎': '閻', '阔': '闊',
      '飓': '颶', '飘': '飄', '飙': '飆', '鸟': '鳥', '鸡': '雞', '鸭': '鴨', '鹅': '鵝',
      '难': '難', '树': '樹', '花': '花', '莉': '莉', '克': '克', '雷': '雷', '响': '響',
      '藏': '藏', '玛': '瑪', '冰': '冰', '霜': '霜', '雪': '雪', '雾': '霧', '露': '露',
      '凤': '鳳', '圣': '聖', '洁': '潔', '恶': '惡', '义': '義', '护': '護', '坏': '壞', '创': '創',
      '造': '造', '毁': '毀', '灭': '滅', '重': '重', '生': '生', '丽': '麗', '亚': '亞', '拉': '拉',
      '固': '固', '盖': '蓋', '洛': '洛', '奇': '奇', '宙': '宙', '斯': '斯',
      '哲': '哲', '尔': '爾', '奈': '奈', '萨': '薩', '罗': '羅', '兹': '茲', '雨': '雨',
      '光': '光', '影': '影', '暗': '暗', '夜': '夜', '日': '日', '星': '星', '月': '月',
      '海': '海', '洋': '洋', '湖': '湖', '水': '水', '火': '火', '土': '土', '石': '石',
      '暴': '暴', '灾': '災', '祸': '禍', '福': '福', '寿': '壽', '苦': '苦', '痛': '痛',
      '病': '病', '群众': '群眾', '人': '人', '物': '物', '事': '事', '件': '件', '情': '情',
      '理': '理', '规': '規', '律': '律', '度': '度', '器': '器', '具': '具', '积': '積',
      '高': '高', '深': '深', '宽': '寬', '广': '廣', '长': '長', '大': '大', '小': '小',
      '多': '多', '少': '少', '单': '單', '差': '差', '异': '異', '同': '同', '类': '類',
      '型': '型', '阵': '陣', '营': '營', '杀': '殺', '图': '圖', '鉴': '鑑',
      '认': '認', '让': '讓', '请': '請', '诸': '諸', '诺': '諾', '读': '讀', '变': '變',
      '来': '來', '头': '頭', '虽': '雖', '敌': '敵', '终': '終', '断': '斷', '续': '續',
      '处': '處', '线': '線', '练': '練', '红': '紅', '绿': '綠', '蓝': '藍', '黄': '黃',
      '级': '級', '纪': '紀', '约': '約', '细': '細', '绍': '紹', '经': '經', '绘': '繪',
      '统': '統', '绩': '績', '绪': '緒', '维': '維', '罚': '罰', '罢': '罷', '者': '者',
      '联': '聯', '聪': '聰', '声': '聲', '临': '臨', '旧': '舊', '药': '藥', '苏': '蘇',
      '苹果': '蘋果', '苹': '蘋', '落': '落', '葛': '葛', '虚': '虛', '蝇': '蠅', '蚁': '蟻',
      '蚕': '蠶', '蛮': '蠻', '触': '觸', '访': '訪', '许': '許', '诉': '訴', '诊': '診',
      '评': '評', '词': '詞', '译': '譯', '诗': '詩', '诞': '誕', '询': '詢', '诵': '誦',
      '课': '課', '谅': '諒', '辨': '辨', '辩': '辯', '赶': '趕', '赵': '趙', '趋': '趨',
      '跃': '躍', '践': '踐', '躯': '軀', '办': '辦', '辞': '辭', '农': '農', '远': '遠',
      '遣': '遣', '述': '述', '迦': '迦', '透': '透', '逐': '逐', '途': '途', '通': '通',
      '逛': '逛', '逝': '逝', '逞': '逞', '速': '速', '逢': '逢', '逮': '逮', '逯': '逯',
      '週': '週', '兽': '獸', '医': '醫', '酱': '醬', '释': '釋', '釜': '釜', '钐': '釤',
      '钒': '釩', '钠': '鈉', '钝': '鈍', '钡': '鋇', '钣': '鈑', '钤': '鈐', '钦': '欽',
      '钧': '鈞', '钨': '鎢', '钩': '鉤', '钪': '鈧', '钫': '鈁', '钬': '編', '钭': '鈄',
      '钮': '鈕', '钯': '鈀', '钰': '鈺', '钱': '錢', '钲': '鉦', '钳': '鉗', '钴': '鈷',
      '钵': '鉢', '钶': '鈳', '钷': '鉕', '钹': '鈸', '钺': '鉞', '钼': '鉬', '钽': '鉭',
      '钾': '鉀', '钿': '鈿', '铀': '鈾', '铂': '鉑', '铅': '鉛', '铆': '鉚',
      '铓': '', '锡': '錫', '镖': '鏢', '镜': '鏡', '错': '錯', '镑': '鎊', '镭': '鐳',
      '镰': '鐮', '镐': '鎬', '阻': '阻', '陆': '陸', '陇': '隴', '陈': '陳',
      '限': '限', '陕': '陝', '陨': '隕', '险': '險', '随': '隨', '隐': '隱', '隶': '隸',
      '雉': '雉', '雇': '雇', '集': '集', '雕': '雕', '雏': '雛', '杂': '雜', '离': '離',
      '霸': '霸', '靓': '靚', '静': '靜', '韩': '韓', '韧': '韌', '顶': '頂', '顷': '頃',
      '项': '項', '顺': '順', '须': '須', '顿': '頓', '颁': '頒', '预': '預', '颈': '頸',
      '颊': '頰', '颜': '顏', '额': '額', '颚': '顎', '颠': '顛', '颤': '顫', '显': '顯',
      '驳': '駁', '驴': '驢', '驶': '駛', '驷': '駟', '驹': '駒',
      '驻': '駐', '驼': '駝', '驿': '驛', '骄': '驕', '验': '驗', '骏': '駿', '骑': '騎',
      '骗': '騙', '骚': '騷', '骡': '騾', '骤': '驟', '骸': '骸', '髌': '髕',
      '魂': '魂', '魅': '魅', '魏': '魏', '鱿': '魷', '鲁': '魯', '鲍': '鮑', '鲂': '魴',
      '鲆': '鮃', '鲱': '鯡', '鲫': '鯽', '鳄': '鱷', '鲸': '鯨', '鸣': '鳴',
      '鸩': '鴆', '鸦': '鴉', '鸥': '鷗', '鸯': '鴦', '鸳': '鴛', '鸵': '鴕', '鸽': '鴿',
      '鸾': '鸞', '鸿': '鴻', '鹂': '鸝', '鹦': '鸚', '鹫': '鷲', '雚': '雚',
      '麦': '麥', '麻': '麻', '黉': '黌', '黩': '黷', '点': '點',
      '党': '黨', '黡': '黶', '鼋': '黿', '鼍': '鼉', '龈': '齦', '龚': '龔'
    };
    return str.split('').map(char => S2T_DICT[char] || char).join('');
  }

  // Robust Local Fallback Helpers for TCG Terms
  function translateTextToTCLocally(text: string): string {
    if (!text) return '';
    let res = text;
    
    const terms: [RegExp, string][] = [
      [/对战主场/g, '戰鬥場'],
      [/备战区/g, '備戰區'],
      [/丢弃/g, '丟棄'],
      [/弃牌区/g, '棄牌區'],
      [/牌组/g, '牌組'],
      [/手牌/g, '手牌'],
      [/奖赏卡/g, '獎賞卡'],
      [/伤害/g, '傷害'],
      [/特性/g, '特性'],
      [/进化/g, '進化'],
      [/基础/g, '基礎'],
      [/1阶进化/g, '1階進化'],
      [/2阶进化/g, '2階進化'],
      [/训练家/g, '訓練家'],
      [/物品/g, '物品'],
      [/支援者/g, '支援者'],
      [/竞技场/g, '競技場'],
      [/能量/g, '能量'],
      [/掷硬币/g, '擲硬幣'],
      [/正面/g, '正面'],
      [/反面/g, '反面'],
      [/对手/g, '對手'],
      [/宝可梦/g, '寶可夢']
    ];

    for (const [regex, replacement] of terms) {
      res = res.replace(regex, replacement);
    }

    return convertToTC(res);
  }

  function translateTextToJALocally(text: string): string {
    if (!text) return '';
    let res = text;
    
    const terms: [RegExp, string][] = [
      [/对战主场/g, 'バトル場'],
      [/备战区/g, 'ベンチ'],
      [/弃牌区/g, 'トラッシュ'],
      [/丢弃/g, 'トラッシュする'],
      [/手牌/g, '手札'],
      [/牌组/g, '山札'],
      [/奖赏卡/g, 'サイド'],
      [/伤害/g, 'ダメージ'],
      [/能量/g, 'エネルギー'],
      [/特性/g, '特性'],
      [/掷硬币/g, 'コイントス'],
      [/正面/g, 'オモテ'],
      [/反面/g, 'ウラ'],
      [/对手/g, '相手'],
      [/宝可梦/g, 'ポケモン'],
      [/物品/g, 'グッズ'],
      [/支援者/g, 'サポート'],
      [/竞技场/g, 'スタジアム'],
      [/弱点/g, '弱点'],
      [/抵抗力/g, '抵抗力'],
      [/撤退/g, 'にげる'],
      [/基础/g, 'たね'],
      [/1阶进化/g, '1進化'],
      [/2阶进化/g, '2進化'],
      [/进化/g, '進化'],
      [/回合/g, '番'],
      [/你的番/g, '自分の番'],
      [/对手的番/g, '相手の番'],
      [/增加/g, '追加'],
      [/使用/g, '使う'],
      [/选择/g, '選ぶ'],
      [/受到/g, '受ける'],
      [/气绝/g, 'きぜつ'],
      [/张/g, '枚'],
      [/个/g, '個'],
      [/直到下一次/g, '次の'],
      [/结束/g, '終了'],
      [/效果/g, '効果'],
      [/招式/g, 'ワザ'],
      [/回复/g, '回復'],
      [/生命值/g, 'HP']
    ];

    for (const [regex, replacement] of terms) {
      res = res.replace(regex, replacement);
    }

    return res;
  }

  function translateCardNameLocally(name: string, targetRegion: 'TC' | 'JA'): string {
    if (!name) return '';
    
    // Find base pokemon name in POKEMON_LIST
    const sortedPokeList = [...POKEMON_LIST].sort((a, b) => b.name.length - a.name.length);
    const basePoke = sortedPokeList.find(p => name.includes(p.name));
    
    if (basePoke) {
      try {
        let targetBaseName = '';
        if (targetRegion === 'TC') {
          targetBaseName = pokemon.getName(basePoke.id, 'zh-Hant');
        } else {
          targetBaseName = pokemon.getName(basePoke.id, 'ja');
        }
        
        if (targetBaseName) {
          let restOfName = name.replace(basePoke.name, '');
          if (targetRegion === 'TC') {
            restOfName = convertToTC(restOfName);
          } else {
            restOfName = restOfName
              .replace(/的/g, 'の')
              .replace(/超级/g, 'メガ')
              .replace(/巨大/g, 'キョダイ');
          }
          return `${targetBaseName}${restOfName}`;
        }
      } catch (e) {
        console.warn(`Local name translation failed for ${name}:`, e);
      }
    }
    
    return targetRegion === 'TC' ? convertToTC(name) : name;
  }

  // Translate Card Detail dynamically on-the-fly to the requested region's language
  async function translateCardDetail(cardDetail: any, region: string): Promise<any> {
    if (!cardDetail) return cardDetail;
    const targetRegion = region.toUpperCase();

    if (targetRegion === 'CS') {
      return cardDetail; // Already Simplified Chinese
    }

    // 1. Traditional Chinese (TC) translation using Gemini first
    if (targetRegion === 'TC' && isGeminiAvailable()) {
      try {
        const prompt = `You are a professional Pokémon TCG localization expert. Translate this Pokémon card data from Simplified Chinese into authentic, official Traditional Chinese (Taiwan/Hong Kong official PTCG terminology).
Maintain official Traditional Chinese terminology:
- "对战主场" -> "戰鬥場"
- "备战区" -> "備戰區"
- "丢弃" -> "丟棄"
- "弃牌区" -> "棄牌區"
- "牌组" -> "牌組"
- "手牌" -> "手牌"
- "奖赏卡" -> "獎賞卡"
- "伤害" -> "傷害"
- "特性" -> "特性"
- "进化" -> "進化"
- "基础" -> "基礎"
- "1阶进化" -> "1階進化"
- "2阶进化" -> "2階進化"
- "训练家" -> "訓練家"
- "物品" -> "物品"
- "支援者" -> "支援者"
- "竞技场" -> "競技場"
- "能量" -> "能量"
- "掷硬币" -> "擲硬幣"
- "正面" -> "正面"
- "反面" -> "反面"
- "对手" -> "對手"
- "宝可梦" -> "寶可夢"

JSON Data to translate:
{
  "name": "${cardDetail.name}",
  "description": "${cardDetail.description || ''}",
  "attacks": ${JSON.stringify(cardDetail.pokemonAttr?.attack?.map((a: any) => ({ name: a.name, text: a.text || '' })) || [])}
}

Return ONLY a raw JSON object matching this structure (no markdown blocks, no other text):
{
  "name": "Official Traditional Chinese Name",
  "description": "Official Traditional Chinese rules/lore text",
  "attacks": [
    { "name": "Official Traditional Chinese Attack Name", "text": "Official Traditional Chinese Attack Text" }
  ]
}`;

        const response = await generateContentWithRetry({
          model: 'gemini-3.5-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          }
        });

        if (response.text) {
          let text = response.text.trim();
          if (text.startsWith('```')) {
            text = text.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
          }
          const parsed = JSON.parse(text);
          const copy = JSON.parse(JSON.stringify(cardDetail));
          copy.name = parsed.name || copy.name;
          copy.description = parsed.description || copy.description;
          if (copy.pokemonAttr && copy.pokemonAttr.attack && parsed.attacks) {
            copy.pokemonAttr.attack = copy.pokemonAttr.attack.map((att: any, idx: number) => {
              const transAtt = parsed.attacks[idx];
              return {
                ...att,
                name: transAtt?.name || att.name,
                text: transAtt?.text || att.text
              };
            });
          }
          return copy;
        }
      } catch (err) {
        console.warn('Failed to translate card detail to Traditional Chinese via Gemini, falling back to local database:', err);
        handleGeminiError(err);
      }
    }

    // 2. Japanese (JA) translation using Gemini first
    if (targetRegion === 'JA' && isGeminiAvailable()) {
      try {
        const prompt = `You are a professional Pokémon TCG localization expert. Translate this Pokémon card data from Simplified Chinese into authentic, official Japanese. 
Maintain official terminology (e.g. "伤害" -> "ダメージ", "备战区" -> "ベンチ", "对战主场" -> "バトル場", "丢弃" -> "トラッシュ", "硬币" -> "コイントス", "回合" -> "番", "对手" -> "相手", "牌组" -> "山札").

JSON Data to translate:
{
  "name": "${cardDetail.name}",
  "description": "${cardDetail.description || ''}",
  "attacks": ${JSON.stringify(cardDetail.pokemonAttr?.attack?.map((a: any) => ({ name: a.name, text: a.text || '' })) || [])}
}

Return ONLY a raw JSON object matching this structure (no markdown blocks, no other text):
{
  "name": "Official Japanese Name",
  "description": "Official Japanese rules/lore text",
  "attacks": [
    { "name": "Official Japanese Attack Name", "text": "Official Japanese Attack Text" }
  ]
}`;

        const response = await generateContentWithRetry({
          model: 'gemini-3.5-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          }
        });

        if (response.text) {
          let text = response.text.trim();
          if (text.startsWith('```')) {
            text = text.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
          }
          const parsed = JSON.parse(text);
          const copy = JSON.parse(JSON.stringify(cardDetail));
          copy.name = parsed.name || copy.name;
          copy.description = parsed.description || copy.description;
          if (copy.pokemonAttr && copy.pokemonAttr.attack && parsed.attacks) {
            copy.pokemonAttr.attack = copy.pokemonAttr.attack.map((att: any, idx: number) => {
              const transAtt = parsed.attacks[idx];
              return {
                ...att,
                name: transAtt?.name || att.name,
                text: transAtt?.text || att.text
              };
            });
          }
          return copy;
        }
      } catch (err) {
        console.warn('Failed to translate card detail to Japanese via Gemini, falling back to local database:', err);
        handleGeminiError(err);
      }
    }

    // --- LOCAL FALLBACKS ---
    if (targetRegion === 'TC') {
      const copy = JSON.parse(JSON.stringify(cardDetail));
      copy.name = translateCardNameLocally(copy.name, 'TC');
      if (copy.description) copy.description = translateTextToTCLocally(copy.description);
      if (copy.artist) copy.artist = translateTextToTCLocally(copy.artist);
      if (copy.pokemonAttr) {
        if (copy.pokemonAttr.stage) copy.pokemonAttr.stage = translateTextToTCLocally(copy.pokemonAttr.stage);
        if (copy.pokemonAttr.attack) {
          copy.pokemonAttr.attack = copy.pokemonAttr.attack.map((att: any) => ({
            ...att,
            name: translateTextToTCLocally(att.name),
            text: att.text ? translateTextToTCLocally(att.text) : ''
          }));
        }
      }
      return copy;
    }

    if (targetRegion === 'JA') {
      const copy = JSON.parse(JSON.stringify(cardDetail));
      copy.name = translateCardNameLocally(copy.name, 'JA');
      if (copy.description) copy.description = translateTextToJALocally(copy.description);
      if (copy.artist) copy.artist = translateTextToJALocally(copy.artist);
      if (copy.pokemonAttr) {
        if (copy.pokemonAttr.stage) copy.pokemonAttr.stage = translateTextToJALocally(copy.pokemonAttr.stage);
        if (copy.pokemonAttr.attack) {
          copy.pokemonAttr.attack = copy.pokemonAttr.attack.map((att: any) => ({
            ...att,
            name: translateTextToJALocally(att.name),
            text: att.text ? translateTextToJALocally(att.text) : ''
          }));
        }
      }
      return copy;
    }

    return cardDetail;
  }

  // Resolve official Chinese/English names from the app's own curated POKEMON_LIST
  // (the source of truth for display names), falling back to the `pokemon` npm package
  // only when POKEMON_LIST lacks the entry.
  // The `pokemon` package's zh-Hans names are unreliable for several species
  // (e.g. it returns "班吉拉" instead of "班基拉斯" for #248, "河马王" instead of
  // "呆呆王" for #199), which previously made card searches return zero results.
  const resolveLocalNames = (idVal: number): { zh?: string; en?: string } | null => {
    const p = POKEMON_LIST.find((x) => x.id === idVal);
    if (!p) return null;
    return { zh: p.name, en: p.nameEn };
  };

  // Proxy routes for tcg.mik.moe card data
  app.get('/api/ptcg/search', async (req, res) => {
    const { name, id, region = 'CS' } = req.query;
    if (!name || typeof name !== 'string') {
      return res.status(400).json({ error: 'Missing name parameter' });
    }

    const idVal = parseInt(id as string || '0', 10);
    const targetRegion = (region as string || 'CS').toUpperCase() as 'CS' | 'TC' | 'JA' | 'EN';

    // 1. Resolve translated names for the response
    let translatedName = name;
    let englishName = '';

    if (idVal >= 1 && idVal <= 1025) {
      try {
        const loc = resolveLocalNames(idVal);
        englishName = loc?.en || pokemon.getName(idVal, 'en');
        if (targetRegion === 'TC') {
          translatedName = pokemon.getName(idVal, 'zh-Hant');
        } else if (targetRegion === 'JA') {
          translatedName = pokemon.getName(idVal, 'ja');
        } else if (targetRegion === 'EN') {
          translatedName = englishName;
        } else {
          translatedName = pokemon.getName(idVal, 'zh-Hans');
        }
      } catch (e) {
        console.warn(`Translation failed for ID ${idVal}:`, e);
      }
    }

    // 2. For English (美版), query official pokemontcg.io first
    if (targetRegion === 'EN' && englishName) {
      try {
        const queryTerm = englishName;
        const pTcgUrl = `https://api.pokemontcg.io/v2/cards?q=name:"${encodeURIComponent(queryTerm)}"&pageSize=60`;
        const pTcgRes = await fetch(pTcgUrl);
        if (pTcgRes.ok) {
          const pTcgJson = await pTcgRes.json();
          if (pTcgJson.data && pTcgJson.data.length > 0) {
            const list = pTcgJson.data.map((card: any) => ({
              setCode: card.set.id,
              cardIndex: card.number,
              cardName: card.name,
              rarity: card.rarity || 'Common',
              artist: card.artist || 'Unknown',
              imageUrl: card.images?.small || card.images?.large,
              isEnglish: true,
              region: 'EN'
            }));
            return res.json({
              code: 200,
              msg: 'success',
              data: { list }
            });
          }
        }
      } catch (e) {
        console.error('Failed to search from pokemontcg.io, falling back to tcg.mik.moe:', e);
      }
    }

    // 3. Always query tcg.mik.moe using the Simplified Chinese Name to maximize coverage and accuracy
    let simplifiedSearchName = name;
    if (idVal >= 1 && idVal <= 1025) {
      const loc = resolveLocalNames(idVal);
      if (loc?.zh) {
        simplifiedSearchName = loc.zh;
      } else {
        try {
          simplifiedSearchName = pokemon.getName(idVal, 'zh-Hans');
        } catch (e) {
          const p = POKEMON_LIST.find(x => x.id === idVal);
          if (p) simplifiedSearchName = p.name;
        }
      }
    }

    let searchTerms = [simplifiedSearchName];
    // Also try the `pokemon` package's zh-Hans name as an alternate candidate.
    // mik.moe sometimes indexes cards under older/alternate Chinese names
    // (e.g. #233 "3D龙II", #474 "3D龙Z") that the package returns, so querying
    // both maximizes coverage and avoids false "no results".
    if (idVal >= 1 && idVal <= 1025) {
      try {
        const pkgName = pokemon.getName(idVal, 'zh-Hans');
        if (pkgName && !searchTerms.includes(pkgName)) searchTerms.push(pkgName);
      } catch (e) {}
    }
    const normName = simplifiedSearchName.replace(/^超級/, '超级');
    if (normName.startsWith('超级')) {
      const baseName = normName.replace(/^超级/, '');
      searchTerms = [
        `M${baseName}`,
        baseName,
        ...searchTerms
      ];
    }
    searchTerms = [...new Set(searchTerms)];

    // Search-only aliases for species whose cards are indexed on mik.moe under a
    // different spelling than the curated display name (e.g. Roman-numeral "Ⅱ" vs
    // digit "2": #233 Porygon2 is indexed as "多边兽2型"). These do NOT change the
    // displayed name, only widen the card lookup.
    const CARD_SEARCH_ALIASES: Record<number, string[]> = {
      233: ['多边兽2', '多边兽2型'],
    };
    if (idVal >= 1 && idVal <= 1025 && CARD_SEARCH_ALIASES[idVal]) {
      for (const alias of CARD_SEARCH_ALIASES[idVal]) {
        if (!searchTerms.includes(alias)) searchTerms.push(alias);
      }
    }

    try {
      let combinedList: any[] = [];
      const seenCards = new Set<string>();

      for (const term of searchTerms) {
        const response = await fetch('https://tcg.mik.moe/api/v3/card/card-basic-search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            searchText: term,
            exact: false,
            unique: true,
            page: 1,
            pageSize: 100
          })
        });
        
        if (response.ok) {
          const json = await response.json();
          if (json.code === 200 && json.data?.list?.length > 0) {
            for (const card of json.data.list) {
              const cardId = `${card.setCode}-${card.cardIndex}`;
              if (!seenCards.has(cardId)) {
                seenCards.add(cardId);
                combinedList.push({
                  ...card,
                  region: getCardRegion(card.setCode)
                });
              }
            }
          }
        }
      }

      // STRICT SIBLING FILTERING: only keep cards containing the exact simplified Chinese name
      // This completely solves "个别宝可梦卡牌中混入了其它宝可梦的数据"
      let filteredList = combinedList;
      if (idVal >= 1 && idVal <= 1025) {
        // Accept a card if its name contains ANY of the candidate search terms
        // (covers alternate mik.moe index names like "3D龙II" for #233 / "3D龙Z" for #474).
        filteredList = combinedList.filter(card => {
          return card.cardName && searchTerms.some((t) => card.cardName.includes(t));
        });
      }

      // Translate the search result list names on the fly for the selected region
      filteredList = filteredList.map(card => {
        const copy = { ...card };
        if (targetRegion === 'TC') {
          copy.cardName = convertToTC(copy.cardName);
        } else if (targetRegion === 'JA' && idVal >= 1 && idVal <= 1025) {
          try {
            const jpName = pokemon.getName(idVal, 'ja');
            const zhName = resolveLocalNames(idVal)?.zh || pokemon.getName(idVal, 'zh-Hans');
            copy.cardName = copy.cardName.replace(zhName, jpName);
          } catch (e) {}
        } else if (targetRegion === 'EN' && idVal >= 1 && idVal <= 1025) {
          try {
            const enName = pokemon.getName(idVal, 'en');
            const zhName = resolveLocalNames(idVal)?.zh || pokemon.getName(idVal, 'zh-Hans');
            copy.cardName = copy.cardName.replace(zhName, enName);
          } catch (e) {}
        }
        return copy;
      });

      return res.json({
        code: 200,
        msg: 'success',
        data: { list: filteredList }
      });
    } catch (error: any) {
      console.error('PTCG Search failed:', error);
      return res.status(500).json({ error: error.message });
    }
  });

  app.get('/api/ptcg/detail', async (req, res) => {
    const { setCode, cardIndex, isEnglish, region = 'CS' } = req.query;
    if (!setCode || typeof setCode !== 'string' || !cardIndex || typeof cardIndex !== 'string') {
      return res.status(400).json({ error: 'Missing setCode or cardIndex parameter' });
    }

    const cacheKey = `${setCode}-${cardIndex}-${region}`;
    if (translationCache[cacheKey]) {
      return res.json({
        code: 200,
        msg: 'success',
        data: translationCache[cacheKey]
      });
    }

    if (isEnglish === 'true') {
      try {
        const pTcgUrl = `https://api.pokemontcg.io/v2/cards?q=set.id:"${encodeURIComponent(setCode)}" number:"${encodeURIComponent(cardIndex)}"`;
        const response = await fetch(pTcgUrl);
        if (response.ok) {
          const json = await response.json();
          if (json.data && json.data.length > 0) {
            const card = json.data[0];
            
            const typeToLetter = (type: string): string => {
              const map: { [key: string]: string } = {
                Grass: 'G',
                Fire: 'R',
                Water: 'W',
                Lightning: 'L',
                Psychic: 'P',
                Fighting: 'F',
                Darkness: 'D',
                Metal: 'M',
                Dragon: 'N',
                Colorless: 'C'
              };
              return map[type] || 'C';
            };
            
            const mappedDetail = {
              code: 200,
              data: {
                name: card.name,
                nameEn: card.name,
                releaseDate: card.set.releaseDate,
                setCode: card.set.id,
                cardIndex: card.number,
                rarity: card.rarity || 'Common',
                artist: card.artist || 'Unknown',
                description: card.rules?.join('\n') || '',
                imageUrl: card.images?.large || card.images?.small,
                isEnglish: true,
                pokemonAttr: {
                  hp: card.hp || '100',
                  stage: card.subtypes?.[0] || 'Basic',
                  energyType: typeToLetter(card.types?.[0] || 'Colorless'),
                  attack: card.attacks?.map((att: any) => ({
                    cost: att.cost?.map((c: string) => typeToLetter(c)).join('') || 'C',
                    name: att.name,
                    damage: att.damage || '',
                    text: att.text || ''
                  })) || []
                },
                regulationLegal: {
                  standard: card.legalities?.standard === 'Legal'
                },
                regulationMark: card.regulationMark || ''
              }
            };
            return res.json(mappedDetail);
          }
        }
      } catch (e: any) {
        console.error('Failed to get detail from pokemontcg.io, falling back to tcg.mik.moe:', e);
      }
    }

    try {
      const response = await fetch('https://tcg.mik.moe/api/v3/card/card-detail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ setCode, cardIndex })
      });
      if (!response.ok) {
        throw new Error(`tcg.mik.moe detail API error: ${response.status}`);
      }
      const data = await response.json();
      if (data.code === 200 && data.data) {
        data.data = await translateCardDetail(data.data, region as string);
        translationCache[cacheKey] = data.data;
        saveTranslationCache();
      }
      return res.json(data);
    } catch (error: any) {
      console.error('PTCG Detail failed:', error);
      return res.status(500).json({ error: error.message });
    }
  });

  // API Route - Get Pokemon Ability Explanation (Simplified/Traditional/Japanese)
  const abilityExplanationCache = new Map<string, string>();

  function getLocalAbilityExplanationByNames(cn: string, en: string): string | null {
    const localDict: { [key: string]: string } = {
      '茂盛': '当生命值（HP）减少到1/3以下时，草属性招式的威力提高50%。',
      'overgrow': '当生命值（HP）减少到1/3以下时，草属性招式的威力提高50%。',
      '猛火': '当生命值（HP）减少到1/3以下时，火属性招式的威力提高50%。',
      'blaze': '当生命值（HP）减少到1/3以下时，火属性招式的威力提高50%。',
      '激流': '当生命值（HP）减少到1/3以下时，水属性招式的威力提高50%。',
      'torrent': '当生命值（HP）减少到1/3以下时，水属性招式的威力提高50%。',
      '虫之预感': '当生命值（HP）减少到1/3以下时，虫属性招式的威力提高50%。',
      'swarm': '当生命值（HP）减少到1/3以下时，虫属性招式的威力提高50%。',
      '静电': '受到接触类招式攻击时，有30%的几率使对手陷入麻痹状态。',
      'static': '受到接触类招式攻击时，有30%的几率使对手陷入麻痹状态。',
      '避雷针': '将电属性的招式吸引到自己身上，并使自己的特攻提升1级，同时使该招式无效。',
      'lightningrod': '将电属性的招式吸引到自己身上，并使自己的特攻提升1级，同时使该招式无效。',
      '蓄电': '受到电属性招式攻击时不会受到伤害，而是会回复相当于最大HP 1/4的生命。',
      'voltabsorb': '受到电属性招式攻击时不会受到伤害，而是会回复相当于最大HP 1/4的生命。',
      '储水': '受到水属性招式攻击时不会受到伤害，而是会回复相当于最大HP 1/4的生命。',
      'waterabsorb': '受到水属性招式攻击时不会受到伤害，而是会回复相当于最大HP 1/4的生命。',
      '引火': '受到火属性招式攻击时，吸收火焰并使自己的火属性招式威力提升50%，同时使该招式无效。',
      'flashfire': '受到火属性招式攻击时，吸收火焰并使自己的火属性招式威力提升50%，同时使该招式无效。',
      '飘浮': '免疫地面属性的招式、沙暴天气、黏黏网和毒菱等场地效果。',
      'levitate': '免疫地面属性的招式、沙暴天气、黏黏网和毒菱等场地效果。',
      '威吓': '出场时，使对手所有宝可梦的攻击降低1级。',
      'intimidate': '出场时，使对手所有宝可梦的攻击降低1级。',
      '加速': '每回合结束时，自己的速度都会提升1级。',
      'speedboost': '每回合结束时，自己的速度都会提升1级。',
      '同步': '当自己陷入灼伤、中毒或麻痹状态时，会将相同的异常状态传给对手。',
      'synchronize': '当自己陷入灼伤、中毒或麻痹状态时，会将相同的异常状态传给对手。',
      '不屈之心': '每次陷入畏缩状态时，自己的速度都会提升1级。',
      'steadfast': '每次陷入畏缩状态时，自己的速度都会提升1级。',
      '压迫感': '给对手施加压迫感，使其使用招式时额外消耗1点PP值。',
      'pressure': '给对手施加压迫感，使其使用招式时额外消耗1点PP值。',
      '复眼': '自己的招式命中率提升30%。',
      'compoundeyes': '自己的招式命中率提升30%。',
      '坚硬': '即使受到致死攻击，HP也一定会留下1点（满血状态下触发），同时免疫一击必杀招式。',
      '结实': '即使受到致死攻击，HP也一定会留下1点（满血状态下触发），同时免疫一击必杀招式。',
      'sturdy': '即使受到致死攻击，HP也一定会留下1点（满血状态下触发），同时免疫一击必杀招式。',
      '再生力': '退场并回到同行队伍中时，回复最大HP的1/3。',
      'regenerator': '退场并回到同行队伍中时，回复最大HP的1/3。',
      '大力士': '物理攻击（物攻）的数值会变成原来的2倍。',
      'hugepower': '物理攻击（物攻）的数值会变成原来的2倍。',
      '多重鳞片': '当HP全满时，受到的所有攻击伤害会减半。',
      'multiscale': '当HP全满时，受到的所有攻击伤害会减半。',
      '毅力': '陷入异常状态时，自己的物理攻击会提升50%，且无视烧伤导致的攻击减半效果。',
      'guts': '陷入异常状态时，自己的物理攻击会提升50%，且无视烧伤导致的攻击减半效果。',
      '画皮': '抵挡一次对手攻击受到的伤害，随后形态改变并损失最大HP的1/8。',
      'disguise': '抵挡一次对手攻击受到的伤害，随后形态改变并损失最大HP的1/8。',
      '自然回复': '回到同行队伍时，治愈自身的异常状态。',
      'naturalcure': '回到同行队伍时，治愈自身的异常状态。',
      '技术高手': '使用威力小于或等于60的招式时，其威力会提升50%。',
      'technician': '使用威力小于或等于60的招式时，其威力会提升50%。',
      '恶作剧之心': '使用变化招式时，招式的优先度+1。',
      'prankster': '使用变化招式时，招式的优先度+1。',
      '坚硬脑袋': '不会受到自身招式的反作用力伤害（如撞击、双刃头锤等）。',
      'rockhead': '不会受到自身招式的反作用力伤害（如撞击、双刃头锤等）。',
      '沙隐': '在沙暴天气下，闪避率提升20%，且免受沙暴伤害。',
      'sandveil': '在沙暴天气下，闪避率提升20%，且免受沙暴伤害。',
      '雪隐': '在下雪或冰雹天气下，闪避率提升20%，且免受天气伤害。',
      'snowcloak': '在下雪或冰雹天气下，闪避率提升20%，且免受天气伤害。',
      '锐利目光': '命中率不会被对手降低，且忽视对手的闪避率提升。',
      'keeneye': '命中率不会被对手降低，且忽视对手的闪避率提升。',
      '精神力': '免疫畏缩状态，且免疫威吓。',
      'innerfocus': '免疫畏缩状态，且免疫威吓。',
      '粗糙皮肤': '受到接触类招式攻击时，对手会损失最大HP的1/8。',
      'roughskin': '受到接触类招式攻击时，对手会损失最大HP的1/8。',
      '铁刺': '受到接触类招式攻击时，对手会损失最大HP的1/8。',
      'ironbarbs': '受到接触类招式攻击时，对手会损失最大HP的1/8。',
      '天恩': '招式的追加效果（如麻痹、降防、畏缩）触发几率翻倍。',
      'serenegrace': '招式的追加效果（如麻痹、降防、畏缩）触发几率翻倍。',
      '强运': '招式击中要害的几率提升1级（更容易击中对手要害）。',
      'superluck': '招式击中要害的几率提升1级（更容易击中对手要害）。',
      '适应力': '与自身属性相同的招式威力提升（招式属性一致加成从1.5倍提升至2.0倍）。',
      'adaptability': '与自身属性相同的招式威力提升（招式属性一致加成从1.5倍提升至2.0倍）。',
      '颤抖': '受到恶、幽灵、虫属性招式攻击或受到威吓时，速度提升1级。',
      'rattled': '受到恶、幽灵、虫属性招式攻击或受到威吓时，速度提升1级。',
      '魔术镜': '将对手使用的变化招式（如寄生种子、异常状态等）反弹给对手。',
      'magicbounce': '将对手使用的变化招式（如寄生种子、异常状态等）反弹给对手。',
      '魔法防守': '免疫除招式直接伤害以外的一切间接伤害（如毒、沙暴、反伤、天气等）。',
      'magicguard': '免疫除招式直接伤害以外的一切间接伤害（如毒、沙暴、反伤、天气等）。',
      '水幕': '免受灼伤状态影响。',
      'waterveil': '免受灼伤状态影响。',
      '熔岩铠甲': '免受冰冻状态影响。',
      'magmaarmor': '免受冰冻状态影响。',
      '免疫': '免受中毒和剧毒状态影响。',
      'immunity': '免受中毒和剧毒状态影响。',
      '迟钝': '免受着迷、挑衅和威吓状态影响。',
      'oblivious': '免受着迷、挑衅和威吓状态影响。',
      '胆怯': '生命值降到一半以下时，必定会退场并替换队伍中的其他宝可梦。',
      'wimpout': '生命值降到一半以下时，必定会退场并替换队伍中的其他宝可梦。',
      '逃跑': '在与野生宝可梦对战时，必定能顺利逃跑。',
      'runaway': '在与野生宝可梦对战时，必定能顺利逃跑。',
      '捡拾': '在战斗结束后，有10%的几率捡到对手或野外掉落的道具。',
      'pickup': '在战斗结束后，有10%的几率捡到对手或野外掉落的道具。',
      '结实下颚': '所有的啃咬类招式（如咬碎、火焰牙等）威力提升50%。',
      'strongjaw': '所有的啃咬类招式（如咬碎、火焰牙等）威力提升50%。',
      '锐利之牙': '所有的切割类招式（如空气斩、叶刃等）威力提升50%。',
      'sharpness': '所有的切割类招式（如空气斩、叶刃等）威力提升50%。',
      '铁拳': '所有的拳击类招式（如火焰拳、彗星拳等）威力提升20%。',
      'ironfist': '所有的拳击类招式（如火焰拳、彗星拳等）威力提升20%。',
      '友情防守': '当自身在场上时，同伴受到的攻击伤害会减轻25%。',
      'friendguard': '当自身在场上时，同伴受到的攻击伤害会减轻25%。',
      '太阳之力': '在晴朗天气下，特殊攻击（特攻）提升50%，但每回合结束时扣减最大HP的1/8。',
      'solarpower': '在晴朗天气下，特殊攻击（特攻）提升50%，但每回合结束时扣减最大HP的1/8。',
      '叶绿素': '在晴朗天气下，速度会翻倍。',
      'chlorophyll': '在晴朗天气下，速度会翻倍。',
      '拨沙': '在沙暴天气下，速度会翻倍，且免疫沙暴伤害。',
      'sandrush': '在沙暴天气下，速度会翻倍，且免疫沙暴伤害。',
      '拨雪': '在下雪天气下，速度会翻倍。',
      'slushrush': '在下雪天气下，速度会翻倍。',
      '悠游自如': '在下雨天气下，速度会翻倍。',
      'swiftswim': '在下雨天气下，速度会翻倍。',
      '降雨': '出场时，会把天气转为雨天，持续5回合。',
      'drizzle': '出场时，会把天气转为雨天，持续5回合。',
      '日照': '出场时，会把天气转为晴朗天气，持续5回合。',
      'drought': '出场时，会把天气转为晴朗天气，持续5回合。',
      '扬沙': '出场时，会把天气转为沙暴，持续5回合。',
      'sandstream': '出场时，会把天气转为沙暴，持续5回合。',
      '降雪': '出场时，会把天气转为冰雹/下雪，持续5回合。',
      'snowwarning': '出场时，会把天气转为冰雹/下雪，持续5回合。',
      '过滤': '受到效果绝佳的攻击时，受到的伤害减轻25%。',
      'filter': '受到效果绝佳的攻击时，受到的伤害减轻25%。',
      '坚硬岩石': '受到效果绝佳的攻击时，受到的伤害减轻25%。',
      'solidrock': '受到效果绝佳的攻击时，受到的伤害减轻25%。',
      '纯净之躯': '自身的能力数值不会被对手的招式或特性降低。',
      'clearbody': '自身的能力数值不会被对手的招式或特性降低。',
      '白色烟雾': '自身的能力数值不会被对手的招式或特性降低。',
      'whitesmoke': '自身的能力数值不会被对手的招式或特性降低。',
      '破格': '在攻击时，可以无视对手影响招式威力的特性（如坚硬、神奇守护等）。',
      'moldbreaker': '在攻击时，可以无视对手影响招式威力的特性（如坚硬、神奇守护等）。',
      '唱反调': '自身的能力变化发生逆转（降低变成提升，提升变成降低）。',
      'contrary': '自身的能力变化发生逆转（降低变成提升，提升变成降低）。',
      '强行': '放弃招式的追加效果，使该招式的威力提升30%。',
      'sheerforce': '放弃招式的追加效果，使该招式的威力提升30%。',
      '冰冻之躯': '在下雪或冰雹天气下，每回合会恢复最大HP的1/16。',
      'icebody': '在下雪或冰雹天气下，每回合会恢复最大HP的1/16。',
      '雨盘': '在下雨天气下，每回合会恢复最大HP的1/16。',
      'raindish': '在下雨天气下，每回合会恢复最大HP的1/16。',
      '毒疗': '处于中毒状态时不仅不会损失生命值，反而每回合会恢复最大HP的1/8。',
      'poisonheal': '处于中毒状态时不仅不会损失生命值，反而每回合会恢复最大HP的1/8。',
      '干燥皮肤': '受到水属性攻击或处于雨天时恢复生命，但受到火属性招式或处于晴天时会承受额外伤害。',
      'dryskin': '受到水属性攻击或处于雨天时恢复生命，但受到火属性招式或处于晴天时会承受额外伤害。',
      '纯朴': '在攻击和受到攻击时，无视对手的攻击、防御、特攻、特防的能力变化。',
      'unaware': '在攻击和受到攻击时，无视对手的攻击、防御、特攻、特防的能力变化。',
      '无防守': '在场上时，自身与对手所使用的所有招式都必定命中。',
      'noguard': '在场上时，自身与对手所使用的所有招式都必定命中。',
      '狙击手': '击中要害时的伤害提升（从1.5倍提升至2.25倍）。',
      'sniper': '击中要害时的伤害提升（从1.5倍提升至2.25倍）。',
      '超级发射器': '所有的波动和气场类招式（如恶之波动、波导弹等）威力提升50%。',
      'megalauncher': '所有的波动和气场类招式（如恶之波动、波导弹等）威力提升50%。',
      '坚硬爪子': '所有的接触类招式（绝大多数物理招式）威力提升30%。',
      'toughclaws': '所有的接触类招式（绝大多数物理招式）威力提升30%。',
      '磁力': '使场上钢属性 of 宝可梦无法退场或替换。',
      'magnetpull': '使场上钢属性 of 宝可梦无法退场或替换。',
      '影子游戏': '使场上的对手无法退场或替换（除非对手拥有幽灵属性或类似特性）。',
      '踩影': '使场上的对手无法退场或替换（除非对手拥有幽灵属性或类似特性）。',
      'shadowtag': '使场上的对手无法退场或替换（除非对手拥有幽灵属性或类似特性）。',
      '毒手': '使用接触类招式攻击对手时，有30%几率使对手陷入中毒状态。',
      'poisontouch': '使用接触类招式攻击对手时，有30%几率使对手陷入中毒状态。',
      '毒刺': '受到接触类招式攻击时，有30%几率使攻击方陷入中毒状态。',
      'poisonpoint': '受到接触类招式攻击时，有30%几率使攻击方陷入中毒状态。',
      '火焰之躯': '受到接触类招式攻击时，有30%几率使攻击方陷入灼伤状态。',
      'flamebody': '受到接触类招式攻击时，有30%几率使攻击方陷入灼伤状态。',
      '孢子': '受到接触类招式攻击时，有30%几率使攻击方陷入睡眠、麻痹或中毒状态。',
      'spore': '受到接触类招式攻击时，有30%几率使攻击方陷入睡眠、麻痹或中毒状态。',
      '碎裂铠甲': '受到物理招式攻击时，自身的防御降低1级，但速度提升2级。',
      'weakarmor': '受到物理招式攻击时，自身的防御降低1级，但速度提升2级。',
      '怒火冲天': '生命值因受到伤害降到一半以下时，自身特殊攻击（特攻）提升1级。',
      'berserk': '生命值因受到伤害降到一半以下时，自身特殊攻击（特攻）提升1级。',
      '贪吃鬼': '携带的树果（如文柚果等）触发HP门槛从1/4提前至1/2。',
      'gluttony': '携带的树果（如文柚果等）触发HP门槛从1/4提前至1/2。',
      '鳞粉': '免疫任何招式所带来的追加效果（如追加降防、追加麻痹或追加退缩等）。',
      'shielddust': '免疫任何招式所带来的追加效果（如追加降防、追加麻痹或追加退缩等）。',
      '隔音': '不受任何声音招式（如巨声、唱歌、咆哮、灭亡之歌等）的影响。',
      'soundproof': '不受任何声音招式（如巨声、唱歌、咆哮、灭亡之歌等）的影响。',
      '顺手牵羊': '在自身没有携带道具时，受到对手接触攻击后会夺取对手携带的道具。',
      'magician': '在自身没有携带道具时，受到对手接触攻击后会夺取对手携带的道具。',
      '湿气': '任何宝可梦都无法使用自爆、大爆炸等爆炸性招式，且引爆特性失效。',
      'damp': '任何宝可梦都无法使用自爆、大爆炸等爆炸性招式，且引爆特性失效。',
      '硬壳盔甲': '保护自身，使对手的任何招式都无法击中自身的要害。',
      'shellarmor': '保护自身，使对手的任何招式都无法击中自身的要害。',
      '战斗盔甲': '保护自身，使对手的任何招式都无法击中自身的要害。',
      'battlearmor': '保护自身，使对手的任何招式都无法击中自身的要害。',
      '柔软': '免受麻痹状态的影响。',
      'limber': '免受麻痹状态的影响。',
      '亲子爱': '连续攻击两次。第二次攻击会造成25%的额外伤害（仅限部分超级进化宝可梦）。',
      'parentalbond': '连续攻击两次。第二次攻击会造成25%的额外伤害（仅限部分超级进化宝关宝可梦）。'
    };

    const normCn = cn.toLowerCase().replace(/[\s\(\)\/]/g, '').trim();
    const normEn = en.toLowerCase().replace(/[\s\(\)\/\-]/g, '').trim();

    if (normCn && localDict[normCn]) return localDict[normCn];
    if (normEn && localDict[normEn]) return localDict[normEn];

    // Try partial matching on key names
    for (const key of Object.keys(localDict)) {
      if (normCn && (key.includes(normCn) || normCn.includes(key))) {
        return localDict[key];
      }
      if (normEn && (key.includes(normEn) || normEn.includes(key))) {
        return localDict[key];
      }
    }

    return null;
  }

  app.get('/api/ability-explanation', async (req, res) => {
    const rawName = (req.query.name as string || '').trim();
    if (!rawName) {
      return res.status(400).json({ error: 'Ability name is required.' });
    }

    if (abilityExplanationCache.has(rawName)) {
      return res.json({ explanation: abilityExplanationCache.get(rawName) });
    }

    const parts = rawName.split('/').map(p => p.trim()).filter(Boolean);
    const explanations: string[] = [];

    for (const part of parts) {
      // Extract Chinese name (characters)
      const cnMatch = part.match(/[\u4e00-\u9fa5]+/);
      const cnName = cnMatch ? cnMatch[0].trim() : '';

      // Extract English name from parenthesis
      const enMatch = part.match(/\(([^)]+)\)/);
      const enName = enMatch ? enMatch[1].trim() : '';

      let explanation = '';
      
      // Look up locally first
      const localExp = getLocalAbilityExplanationByNames(cnName, enName);
      if (localExp) {
        explanation = localExp;
      } else if (isGeminiAvailable()) {
        try {
          const prompt = `You are a Pokemon battle and mechanics expert. Explain the Pokemon ability "${part}" (specifically focusing on "${cnName || enName}") in simple, accurate, and official Chinese (Simplified Chinese / zh-Hans). 
Explain what it does in battles in 1-2 clear, helpful sentences.
Return ONLY the explanation, without intro, wrapping, or markdown code blocks.`;

          const response = await generateContentWithRetry({
            model: 'gemini-3.5-flash',
            contents: prompt,
          });
          if (response.text) {
            explanation = response.text.trim();
          }
        } catch (err) {
          console.warn(`Failed to fetch ability explanation for ${part} from Gemini:`, err);
          handleGeminiError(err);
        }
      }

      if (!explanation) {
        // Smart contextual fallback explanation generation based on common words in the ability
        const name = cnName || enName || part;
        let guessEffect = '';
        
        if (name.includes('防守') || name.includes('防护') || name.includes('护罩') || name.includes('铠甲') || name.includes('壳') || name.includes('盾') || name.includes('坚硬') || name.includes('结实')) {
          guessEffect = '能在战斗中提供出色的防守保护，免受致命伤害或者减轻特定攻击所造成的伤害。';
        } else if (name.includes('火') || name.includes('焰') || name.includes('热') || name.includes('炎') || name.includes('炽')) {
          guessEffect = '与火属性相关的温热力量。在受到火属性招式或处于特定天气下增强自身，或者在受到接触时使对手陷入灼伤。';
        } else if (name.includes('水') || name.includes('雨') || name.includes('潮') || name.includes('流') || name.includes('湿')) {
          guessEffect = '与水属性相关的滋润力量。在雨天或受到水属性招式攻击时恢复生命值，或者增强自身的属性招式威力。';
        } else if (name.includes('雷') || name.includes('电') || name.includes('磁') || name.includes('闪') || name.includes('蓄')) {
          guessEffect = '与电属性相关的导电磁力。受到电属性招式时无效化伤害并提升自身，或者使攻击的对手陷入麻痹状态。';
        } else if (name.includes('毒') || name.includes('孢') || name.includes('刺') || name.includes('毒')) {
          guessEffect = '具备剧毒或带刺的外皮，在受到接触类招式攻击或主动攻击时，有很高几率使对手陷入中毒或异常状态。';
        } else if (name.includes('飞') || name.includes('羽') || name.includes('风') || name.includes('空') || name.includes('翼') || name.includes('飘')) {
          guessEffect = '借由御风或飞行的轻盈姿态，能够增加自身的速度与闪避，或者免受地面属性招式和沙暴等场地效果的影响。';
        } else if (name.includes('怒') || name.includes('斗') || name.includes('战') || name.includes('力') || name.includes('拳') || name.includes('强') || name.includes('猛')) {
          guessEffect = '激发自身的澎湃斗志或肌肉力量。在生命值降低、受到特定属性伤害或使用特定招式时，大幅度提升自身的攻击力与威力。';
        } else if (name.includes('速') || name.includes('敏') || name.includes('轻') || name.includes('捷') || name.includes('跑') || name.includes('迅')) {
          guessEffect = '极其敏捷的神速身手。在每个回合结束、或者触发特定的天气/道具状态时，成倍提升自身的速度。';
        } else if (name.includes('回复') || name.includes('治愈') || name.includes('疗') || name.includes('躯') || name.includes('体') || name.includes('更') || name.includes('再')) {
          guessEffect = '拥有强大且持久的自愈与生命力。能在每个回合结束、替换退场、或治愈自身异常状态时快速回复生命。';
        } else if (name.includes('气') || name.includes('势') || name.includes('感') || name.includes('威') || name.includes('瞳') || name.includes('眼')) {
          guessEffect = '通过散发强大的精神威压或锐利的目光，在出场时削弱对手的攻击属性，或使其能量招式消耗加倍。';
        } else if (name.includes('心') || name.includes('意') || name.includes('魂') || name.includes('魄') || name.includes('神') || name.includes('纯') || name.includes('静')) {
          guessEffect = '专注于内心的精神意志。免受恐惧、混乱、着迷、挑衅等心灵状态的影响，或者在危机时刻提升速度与特攻。';
        } else {
          guessEffect = '此宝可梦独特的潜能特性，在对战或探索中能激发意想不到的效果与加成，为队伍带来极高的战术配合价值。';
        }
        
        explanation = `这是名为"${name}"的宝可梦专属特性。${guessEffect}`;
      }

      if (parts.length > 1) {
        explanations.push(`【${part}】\n${explanation}`);
      } else {
        explanations.push(explanation);
      }
    }

    const combinedExplanation = explanations.join('\n\n');
    abilityExplanationCache.set(rawName, combinedExplanation);
    return res.json({ explanation: combinedExplanation });
  });

  // In-memory cache for PokeAPI details
  const pokemonDetailsCache = new Map<number, any>();
  const abilityCache = new Map<number, any>();
  const movesCache = new Map<number, any>();

  function hasChinese(str: string): boolean {
    return /[\u4e00-\u9fa5]/.test(str);
  }

  // Local translator helper for abilities list
  function translateAbilitiesLocally(abilitiesList: string[]): string {
    const translatedParts = abilitiesList.map(ab => {
      const target = ab.toLowerCase().replace(/[^a-z0-9]/g, '').trim();
      
      // Look up in POKEMON_LIST
      for (const p of POKEMON_LIST) {
        if (p.ability) {
          const parts = p.ability.split('/');
          for (const part of parts) {
            // e.g. " 避雷针 (Lightning Rod) (隐) "
            const match = part.match(/([^\(]+)\(([^\)]+)\)/);
            if (match) {
              const cn = match[1].trim();
              const en = match[2].trim();
              const enNorm = en.toLowerCase().replace(/[^a-z0-9]/g, '');
              if (enNorm === target) {
                const isHidden = part.includes('(隐)');
                return `${cn} (${en})${isHidden ? ' (隐)' : ''}`;
              }
            }
          }
        }
      }
      return `${ab} (${ab})`;
    });

    // Deduplicate translations
    const uniqueParts = Array.from(new Set(translatedParts));
    return uniqueParts.join(' / ');
  }

  // API Route - Fetch real, accurate details for standard Pokemon (1 to 1025)
  app.get('/api/pokemon-details/:id', async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id) || id < 1 || id > 1025) {
      return res.status(400).json({ error: 'Invalid Pokemon ID. Must be between 1 and 1025.' });
    }

    if (pokemonDetailsCache.has(id)) {
      return res.json(pokemonDetailsCache.get(id));
    }

    // 1. Check if we have a curated, non-generic entry in our local Pokédex list
    const localPoke = POKEMON_LIST.find(p => p.id === id);
    const isGeneric = !localPoke || !localPoke.description || (
      localPoke.description.includes('发现于第') && localPoke.description.includes('世代的宝可梦')
    );

    if (localPoke && !isGeneric) {
      const result = {
        id: localPoke.id,
        name: localPoke.name,
        nameEn: localPoke.nameEn,
        types: localPoke.types,
        stats: localPoke.stats,
        height: localPoke.height,
        weight: localPoke.weight,
        ability: localPoke.ability,
        description: localPoke.description,
      };
      pokemonDetailsCache.set(id, result);
      return res.json(result);
    }

    // 2. Otherwise (is generic or not found), we fetch the REAL official details from PokeAPI or Gemini fallback
    try {
      let pRes: any = null;
      let sRes: any = null;
      let fetchedSuccessfully = false;

      // Try PokeAPI first with a safe timeout of 5.0 seconds to avoid sluggish performance
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);

        try {
          [pRes, sRes] = await Promise.all([
            fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, { signal: controller.signal }).then(r => {
              if (!r.ok) throw new Error(`PokeAPI pokemon fetch failed for ${id}`);
              return r.json();
            }),
            fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`, { signal: controller.signal }).then(r => {
              if (!r.ok) throw new Error(`PokeAPI species fetch failed for ${id}`);
              return r.json();
            })
          ]);
          fetchedSuccessfully = true;
        } finally {
          clearTimeout(timeoutId);
        }
      } catch (fetchErr: any) {
        console.warn(`PokeAPI fetch for ID ${id} timed out or failed, using high-fidelity Gemini fallback. Error:`, fetchErr.message || fetchErr);
      }

      if (fetchedSuccessfully && pRes && sRes) {
        // Extract Chinese Name (prefer Simplified 'zh-hans', fallback to Traditional 'zh-hant', 'zh')
        let nameZhObj = sRes.names.find((n: any) => n.language.name.toLowerCase() === 'zh-hans');
        if (!nameZhObj) {
          nameZhObj = sRes.names.find((n: any) => n.language.name.toLowerCase() === 'zh-hant');
        }
        if (!nameZhObj) {
          nameZhObj = sRes.names.find((n: any) => {
            const l = n.language.name.toLowerCase();
            return l === 'zh' || l.startsWith('zh-');
          });
        }
        let nameZh = nameZhObj ? nameZhObj.name : (localPoke ? localPoke.name : '');
        if (CHINESE_NAME_OVERRIDES[id]) {
          nameZh = CHINESE_NAME_OVERRIDES[id];
        }

        // Extract English Name
        const nameEnObj = sRes.names.find((n: any) => n.language.name === 'en');
        const nameEn = nameEnObj ? nameEnObj.name : (localPoke ? localPoke.nameEn : '');

        // Extract Chinese Description (flavor text, prefer Simplified 'zh-hans', fallback to Traditional 'zh-hant', 'zh')
        let zhFlavorTextEntries = sRes.flavor_text_entries.filter((entry: any) => {
          return entry.language.name.toLowerCase() === 'zh-hans';
        });
        if (zhFlavorTextEntries.length === 0) {
          zhFlavorTextEntries = sRes.flavor_text_entries.filter((entry: any) => {
            return entry.language.name.toLowerCase() === 'zh-hant';
          });
        }
        if (zhFlavorTextEntries.length === 0) {
          zhFlavorTextEntries = sRes.flavor_text_entries.filter((entry: any) => {
            const l = entry.language.name.toLowerCase();
            return l === 'zh' || l.startsWith('zh-');
          });
        }
        let desc = '';
        if (zhFlavorTextEntries.length > 0) {
          // Find the latest entry or just the first one
          desc = zhFlavorTextEntries[zhFlavorTextEntries.length - 1].flavor_text
            .replace(/[\n\f\r\t]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        }

        // Extract stats
        const statsObj = {
          hp: pRes.stats.find((s: any) => s.stat.name === 'hp')?.base_stat || 50,
          attack: pRes.stats.find((s: any) => s.stat.name === 'attack')?.base_stat || 50,
          defense: pRes.stats.find((s: any) => s.stat.name === 'defense')?.base_stat || 50,
          spAtk: pRes.stats.find((s: any) => s.stat.name === 'special-attack')?.base_stat || 50,
          spDef: pRes.stats.find((s: any) => s.stat.name === 'special-defense')?.base_stat || 50,
          speed: pRes.stats.find((s: any) => s.stat.name === 'speed')?.base_stat || 50,
        };

        // Extract height and weight
        const height = pRes.height / 10; // decimeters to meters
        const weight = pRes.weight / 10; // hectograms to kg

        // Extract types (capitalized)
        const types = pRes.types.map((t: any) => {
          const typeName = t.type.name;
          return typeName.charAt(0).toUpperCase() + typeName.slice(1);
        });

        // Get Abilities
        const abilitiesList = pRes.abilities.map((a: any) => {
          const abName = a.ability.name.replace('-', ' ');
          return abName.charAt(0).toUpperCase() + abName.slice(1);
        });

        // Translate ability using local translation first, or fallback to Gemini if needed
        let abilityStr = translateAbilitiesLocally(abilitiesList);
        const translatedSuccessfully = hasChinese(abilityStr);

        if (!translatedSuccessfully && isGeminiAvailable()) {
          try {
            const translationPrompt = `You are a Pokemon data expert. Please translate these Pokemon abilities into official Chinese translation (Simplified Chinese / zh-Hans only), e.g. 'Overgrow' -> '茂盛', 'Static' -> '静电'.
Input abilities list: "${abilitiesList.join(', ')}" for Pokemon "${nameZh || nameEn}".
Return ONLY the formatted Chinese translation (using Simplified Chinese only) with English in parentheses, like: "茂盛 (Overgrow)" or "静电 (Static) / 避雷针 (Lightning Rod) (隐)". Do not include other conversational text or explanation.`;
            
            const response = await generateContentWithRetry({
              model: 'gemini-3.5-flash',
              contents: translationPrompt,
              config: {
                temperature: 0.2,
              }
            });
            if (response.text) {
              abilityStr = response.text.trim();
            }
          } catch (geminiErr) {
            console.warn('Failed to translate abilities via Gemini, fallback to local database:', geminiErr);
            handleGeminiError(geminiErr);
            if (localPoke && localPoke.ability) {
              abilityStr = localPoke.ability;
            }
          }
        } else if (!translatedSuccessfully && localPoke && localPoke.ability) {
          abilityStr = localPoke.ability;
        }

        // Fallback description via Gemini if empty/not-found, or fallback to local database
        if (!desc && isGeminiAvailable()) {
          try {
            const refName = localPoke ? localPoke.name : '';
            const descPrompt = `Provide the official Pokédex description (图鉴介绍/描述) in Chinese (zh-Hans) for Pokemon "${nameZh || refName || nameEn}" which is a ${types.join('/')} type Pokemon. Keep it authentic and accurate to the Pokemon games (like Scarlet/Violet, Legends Arceus, Sword/Shield). Do NOT use generic templates like "xxx is a Gen X Pokemon". Keep it as a beautiful, immersive paragraph of 2-3 sentences.`;
            const response = await generateContentWithRetry({
              model: 'gemini-3.5-flash',
              contents: descPrompt,
            });
            if (response.text) {
              desc = response.text.trim();
            }
          } catch (geminiErr) {
            console.warn('Failed to generate description via Gemini:', geminiErr);
            handleGeminiError(geminiErr);
            if (localPoke && localPoke.description) {
              desc = localPoke.description;
            }
          }
        } else if (!desc && localPoke) {
          desc = localPoke.description;
        }

        const result = {
          id,
          name: CHINESE_NAME_OVERRIDES[id] || nameZh || nameEn || pRes.name,
          nameEn: nameEn || pRes.name,
          types,
          stats: statsObj,
          height,
          weight,
          ability: abilityStr,
          description: desc || `${CHINESE_NAME_OVERRIDES[id] || nameZh || nameEn} is a Pokemon of type ${types.join('/')}.`,
        };

        pokemonDetailsCache.set(id, result);
        return res.json(result);
      }

      // 3. Fallback: If PokeAPI failed, timed out, or returned incomplete data, query Gemini for high-fidelity official data
      if (isGeminiAvailable()) {
        console.log(`Querying Gemini 3.5 Flash for high-quality official details of Pokemon #${id}...`);
        const refName = localPoke ? localPoke.name : '';
        const refNameEn = localPoke ? localPoke.nameEn : '';
        const fallbackPrompt = `You are an official Pokemon master and Pokédex data expert. 
Provide the real, official, and highly accurate details for the National Pokédex Pokemon "${refName}" ("${refNameEn}") with ID #${id}.
This must be the actual official data from the official Pokemon games (like Pokémon Scarlet/Violet, Sword/Shield, Sun/Moon, etc.).

For the description field:
- Provide the actual official Pokédex description (图鉴介绍/描述) in Chinese (zh-Hans), exactly as it appears in the official game Pokédexes.
- DO NOT use generic or procedurally generated templates like "xxx是发现于第x世代的宝可梦，它的属性是xxx" under any circumstances.
- Provide a detailed and authentic explanation of its biology, habits, and legend (2-4 sentences in elegant, official Chinese).

Return a JSON object in this format (do not include any markdown code blocks, return ONLY raw JSON):
{
  "name": "${CHINESE_NAME_OVERRIDES[id] || refName || 'Official Chinese Name'}",
  "nameEn": "${refNameEn || 'Official English Name'}",
  "types": ["Type1", "Type2"], (using English names capitalized, e.g., "Grass", "Poison", "Water", "Fire")
  "stats": {
    "hp": hp_stat_number,
    "attack": attack_stat_number,
    "defense": defense_stat_number,
    "spAtk": special_attack_stat_number,
    "spDef": special_defense_stat_number,
    "speed": speed_stat_number
  },
  "height": height_in_meters,
  "weight": weight_in_kg,
  "ability": "Official main ability in Chinese with English in parenthesis, e.g. 茂盛 (Overgrow)",
  "description": "Authentic official Chinese Pokedex flavor text (e.g. 背上有一颗从诞生起就有的植物种子。随着身体长大，种子也会渐渐变大。)"
}`;

        try {
          const response = await generateContentWithRetry({
            model: 'gemini-3.5-flash',
            contents: fallbackPrompt,
            config: {
              responseMimeType: 'application/json',
            }
          });

          if (response.text) {
            let responseText = response.text.trim();
            if (responseText.startsWith('```')) {
              responseText = responseText.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
            }
            const result = JSON.parse(responseText);
            result.id = id;
            if (CHINESE_NAME_OVERRIDES[id]) {
              result.name = CHINESE_NAME_OVERRIDES[id];
            } else if (refName && (!result.name || result.name.includes('Official') || result.name === '翼燕')) {
              result.name = refName;
            }
            if (refNameEn && (!result.nameEn || result.nameEn.includes('Official'))) {
              result.nameEn = refNameEn;
            }
            pokemonDetailsCache.set(id, result);
            return res.json(result);
          }
        } catch (geminiErr) {
          console.warn('Gemini details generation fallback failed:', geminiErr);
          handleGeminiError(geminiErr);
        }
      }

      // 4. Absolute Fallback: if both PokeAPI and Gemini failed, use local curated database with procedural data
      if (localPoke) {
        const fallbackResult = {
          id: localPoke.id,
          name: localPoke.name,
          nameEn: localPoke.nameEn,
          types: localPoke.types,
          stats: localPoke.stats,
          height: localPoke.height,
          weight: localPoke.weight,
          ability: localPoke.ability,
          description: localPoke.description,
        };
        pokemonDetailsCache.set(id, fallbackResult);
        return res.json(fallbackResult);
      }

      throw new Error('Could not fetch data from any provider.');

    } catch (error: any) {
      console.error(`Error fetching real details for Pokemon ${id}:`, error.message || error);
      // Fallback if possible
      if (localPoke) {
        const fallbackResult = {
          id: localPoke.id,
          name: localPoke.name,
          nameEn: localPoke.nameEn,
          types: localPoke.types,
          stats: localPoke.stats,
          height: localPoke.height,
          weight: localPoke.weight,
          ability: localPoke.ability,
          description: localPoke.description,
        };
        pokemonDetailsCache.set(id, fallbackResult);
        return res.json(fallbackResult);
      }
      return res.status(500).json({ error: 'Failed to fetch PokeAPI/Gemini details and no local fallback was available.' });
    }
  });

  // API Route - Real abilities (including hidden) from PokeAPI
  app.get('/api/pokemon-abilities/:id', async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id) || id < 1 || id > 1025) {
      return res.status(400).json({ error: 'Invalid Pokemon ID. Must be between 1 and 1025.' });
    }
    if (abilityCache.has(id)) return res.json(abilityCache.get(id));
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);
      let pRes: any;
      try {
        pRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, { signal: controller.signal }).then((r) => {
          if (!r.ok) throw new Error('PokeAPI fetch failed');
          return r.json();
        });
      } finally {
        clearTimeout(timeoutId);
      }
      const abilities = (pRes.abilities || []).map((a: any) => ({
        nameEn: a.ability.name,
        isHidden: !!a.is_hidden,
      }));
      const result = { id, abilities };
      abilityCache.set(id, result);
      res.json(result);
    } catch (e: any) {
      res.status(502).json({ error: 'PokeAPI ability fetch failed', detail: e.message });
    }
  });

  // API Route - Real moves categorized from PokeAPI (non-simulated)
  app.get('/api/pokemon-moves/:id', async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id) || id < 1 || id > 1025) {
      return res.status(400).json({ error: 'Invalid Pokemon ID. Must be between 1 and 1025.' });
    }
    if (movesCache.has(id)) return res.json(movesCache.get(id));
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 9000);
      let pRes: any;
      try {
        pRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, { signal: controller.signal }).then((r) => {
          if (!r.ok) throw new Error('PokeAPI fetch failed');
          return r.json();
        });
      } finally {
        clearTimeout(timeoutId);
      }
      const levelUp: any[] = [];
      const machine: any[] = [];
      const tutor: any[] = [];
      for (const m of (pRes.moves || [])) {
        const nameEn = m.move.name;
        let level = 1;
        let method: string | null = null;
        let ssLevel: number | null = null;
        for (const v of m.version_group_details) {
          const lm = v.move_learn_method?.name;
          if (lm === 'level-up') {
            method = 'levelUp';
            if (v.level_learned_at) level = Math.max(level, v.level_learned_at);
            if (v.version_group?.name === 'sword-shield' && v.level_learned_at) ssLevel = v.level_learned_at;
          } else if (lm === 'machine') {
            method = method || 'machine';
          } else if (lm === 'tutor') {
            method = method || 'tutor';
          }
        }
        if (ssLevel) level = ssLevel;
        if (method === 'levelUp') levelUp.push({ nameEn, level });
        else if (method === 'machine') machine.push({ nameEn });
        else if (method === 'tutor') tutor.push({ nameEn });
      }
      const result = { id, levelUp, machine, tutor };
      movesCache.set(id, result);
      res.json(result);
    } catch (e: any) {
      res.status(502).json({ error: 'PokeAPI moves fetch failed', detail: e.message });
    }
  });

  // API Route - Professor Oak Chat
  app.post('/api/oak', async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API is not configured. Please add GEMINI_API_KEY in Settings > Secrets.',
        });
      }

      const { message, history = [] } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      // Convert history to Gemini chat format
      const chatHistory = history.map((h: any) => ({
        role: h.sender === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }],
      }));

      // Create system instruction for Professor Oak
      const systemInstruction = `你是《精灵宝可梦》（神奇宝贝）里广受尊敬的“大木博士”（Professor Oak）。
你性格和蔼、充满智慧、风趣幽默，对宝可梦有着极其深厚的研究。
你应当用中文来回答问题，语气要符合老学者、大木博士的口吻（常以“噢！是你啊！”、“哈哈，这真是个有趣的问题！”、“根据我的研究……”等作为语气助词）。
你可以给训练家提供关于属性克制、配招阵容、宝可梦生态和历史等专业、有趣、实用的战术建议。
请保持简明扼要，且内容一定要专业、严谨。`;

      const response = await generateContentWithRetry({
        model: 'gemini-3.5-flash',
        contents: [...chatHistory, { role: 'user', parts: [{ text: message }] }],
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error('Error in /api/oak:', error);
      res.status(500).json({ error: error.message || 'Error communicating with Gemini' });
    }
  });

  // API Route - Fakemon Generator (Structured JSON Output)
  app.post('/api/fakemon', async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API is not configured. Please add GEMINI_API_KEY in Settings > Secrets.',
        });
      }

      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
      }

      const systemInstruction = `You are a master Pokemon designer. You invent highly creative, balanced, and thematic fan-made Pokémon ("Fakemon") based on user suggestions.
Generate a brand-new Pokemon based on the user's description.
Strictly adhere to the requested schema. Make sure the Pokemon has accurate properties:
- The stats (hp, attack, defense, spAtk, spDef, speed) should be logical and balance out to a total of around 300 to 600 (typical of standard Pokemon).
- Height and weight should fit the description.
- Types must be chosen from standard Pokemon types in English. Use at most 2 types.
- The Chinese name and description must be exceptionally creative, high-quality, and capture the iconic Pokemon pokedex style.`;

      const response = await generateContentWithRetry({
        model: 'gemini-3.5-flash',
        contents: `Create a customized Pokemon based on this design concept: ${prompt}`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: 'Creative Chinese name of the Pokemon (e.g. 炽炎夜蝠)' },
              nameEn: { type: Type.STRING, description: 'Creative English name of the Pokemon (e.g. Pyrobat)' },
              types: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'List of 1 or 2 standard types: Normal, Fire, Water, Grass, Electric, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon, Steel, Fairy',
              },
              stats: {
                type: Type.OBJECT,
                properties: {
                  hp: { type: Type.INTEGER, description: 'Base HP (30-150)' },
                  attack: { type: Type.INTEGER, description: 'Base Attack (30-150)' },
                  defense: { type: Type.INTEGER, description: 'Base Defense (30-150)' },
                  spAtk: { type: Type.INTEGER, description: 'Base Special Attack (30-150)' },
                  spDef: { type: Type.INTEGER, description: 'Base Special Defense (30-150)' },
                  speed: { type: Type.INTEGER, description: 'Base Speed (30-150)' },
                },
                required: ['hp', 'attack', 'defense', 'spAtk', 'spDef', 'speed'],
              },
              height: { type: Type.NUMBER, description: 'Height in meters' },
              weight: { type: Type.NUMBER, description: 'Weight in kilograms' },
              ability: { type: Type.STRING, description: 'Name and description of its primary ability in Chinese (e.g. 烈火缠绕: 受到物理攻击时会让对手陷入灼伤状态。)' },
              description: { type: Type.STRING, description: 'An immersive Pokédex-style lore description of its behavior and environment in Chinese (at least 2-3 sentences).' },
            },
            required: ['name', 'nameEn', 'types', 'stats', 'height', 'weight', 'ability', 'description'],
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Empty response from model');
      }

      const pokemonData = JSON.parse(responseText.trim());
      // Give it a unique negative id to distinguish it as an AI-generated Fakemon
      pokemonData.id = -Math.floor(Math.random() * 100000) - 1000;
      pokemonData.isCustom = true;

      res.json(pokemonData);
    } catch (error: any) {
      console.error('Error in /api/fakemon:', error);
      res.status(500).json({ error: error.message || 'Error generating Pokemon' });
    }
  });

  // API Route - Pokemon Fusion Generator (Structured JSON Output)
  app.post('/api/pokemon-fuse', async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API is not configured. Please add GEMINI_API_KEY in Settings > Secrets.',
        });
      }

      const { pokemonA, pokemonB } = req.body;
      if (!pokemonA || !pokemonB) {
        return res.status(400).json({ error: 'Both pokemonA and pokemonB are required for fusion.' });
      }

      const systemInstruction = `You are a master Pokemon scientist working in Professor Oak's research lab. You specialize in the revolutionary, theoretical field of Pokemon Fusion (合体/融合).
Your task is to take two existing Pokemon and generate a new, fused Pokemon ("Fukemon" or "Fused Pokemon") that inherits properties from both parents in a creative, biologically themed way:
- The stats (hp, attack, defense, spAtk, spDef, speed) must be a logical blend of the two parents, typically averaging their values or slightly higher to show the power of synergy (fusion bonus +10 to +20 total stats).
- The fused height and weight should be a logical combination or intermediate.
- The dual types must be logically selected from the parents' types (e.g., if Charizard (Fire/Flying) and Blastoise (Water) fuse, it could be Fire/Water or Water/Flying).
- The Chinese name and English name must be a clever portmanteau/fusion of the parents' names (e.g., Charizard + Blastoise -> "喷火水箭龟" or "妙蛙皮卡丘").
- The primary ability must be a creative combined or hybrid ability name and description in Chinese (e.g. "猛火雨盘: 拥有猛火与雨盘的双重融合力量，生命值越低火属性威力越强，且在雨天会恢复HP。").
- The Pokedex description in Chinese must be extremely creative, descriptive, and explain how the traits of both parent Pokemon merged to adapt to its environment.`;

      const response = await generateContentWithRetry({
        model: 'gemini-3.5-flash',
        contents: `Fuse these two Pokemon:
Pokemon A: ${pokemonA.name} (${pokemonA.nameEn}), Types: ${pokemonA.types.join('/')}, Stats: ${JSON.stringify(pokemonA.stats)}, Ability: ${pokemonA.ability}
Pokemon B: ${pokemonB.name} (${pokemonB.nameEn}), Types: ${pokemonB.types.join('/')}, Stats: ${JSON.stringify(pokemonB.stats)}, Ability: ${pokemonB.ability}`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: 'Creative combined Chinese name of the fused Pokemon (e.g. 妙蛙皮卡丘)' },
              nameEn: { type: Type.STRING, description: 'Creative combined English name of the fused Pokemon (e.g. Pikabulb)' },
              types: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'List of 1 or 2 standard types: Normal, Fire, Water, Grass, Electric, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon, Steel, Fairy, Dark',
              },
              stats: {
                type: Type.OBJECT,
                properties: {
                  hp: { type: Type.INTEGER, description: 'Base HP (30-250)' },
                  attack: { type: Type.INTEGER, description: 'Base Attack (30-200)' },
                  defense: { type: Type.INTEGER, description: 'Base Defense (30-200)' },
                  spAtk: { type: Type.INTEGER, description: 'Base Special Attack (30-200)' },
                  spDef: { type: Type.INTEGER, description: 'Base Special Defense (30-200)' },
                  speed: { type: Type.INTEGER, description: 'Base Speed (30-200)' },
                },
                required: ['hp', 'attack', 'defense', 'spAtk', 'spDef', 'speed'],
              },
              height: { type: Type.NUMBER, description: 'Height in meters' },
              weight: { type: Type.NUMBER, description: 'Weight in kilograms' },
              ability: { type: Type.STRING, description: 'Name and description of its combined fusion ability in Chinese' },
              description: { type: Type.STRING, description: 'An immersive Pokédex-style description explaining the fusion ecology in Chinese (at least 2-3 sentences).' },
            },
            required: ['name', 'nameEn', 'types', 'stats', 'height', 'weight', 'ability', 'description'],
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Empty response from model');
      }

      const pokemonData = JSON.parse(responseText.trim());
      // Give it a unique negative id to distinguish it as an AI-generated Fakemon/Fusion
      pokemonData.id = -Math.floor(Math.random() * 100000) - 20000;
      pokemonData.isCustom = true;
      pokemonData.isFusion = true;
      pokemonData.fusionParents = {
        idA: pokemonA.id,
        nameA: pokemonA.name,
        isCustomA: pokemonA.isCustom,
        imageUrlA: pokemonA.imageUrl || null,
        idB: pokemonB.id,
        nameB: pokemonB.name,
        isCustomB: pokemonB.isCustom,
        imageUrlB: pokemonB.imageUrl || null
      };

      res.json(pokemonData);
    } catch (error: any) {
      console.error('Error in /api/pokemon-fuse:', error);
      res.status(500).json({ error: error.message || 'Error fusing Pokemons' });
    }
  });

  // API Route - Pokemon AI Image Generator (Imagen 3 / Gemini 3.1 Flash Image fallback)
  app.post('/api/pokemon-generate-image', async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API is not configured. Please add GEMINI_API_KEY in Settings > Secrets.',
        });
      }

      const { pokemon } = req.body;
      if (!pokemon) {
        return res.status(400).json({ error: 'Pokemon data is required for image generation.' });
      }

      const { name, nameEn, types, description, ability } = pokemon;

      // Construct a highly detailed and stylized prompt
      let prompt = `A official high-quality full-body Pokémon illustration of "${name}" (${nameEn}), a custom ${types.join('/')}-type Pokémon. Ability: ${ability}. Description: ${description}. It must be centered against a clean, plain solid white background in the style of official Pokémon Ken Sugimori artwork, with clean elegant line art, vibrant and soft anime cell shading, high-definition digital render, looking epic and highly detailed, 8k resolution.`;

      if (pokemon.isFusion && pokemon.fusionParents) {
        const parentAStr = pokemon.fusionParents.nameA ? `${pokemon.fusionParents.nameA}` : '';
        const parentBStr = pokemon.fusionParents.nameB ? ` and ${pokemon.fusionParents.nameB}` : '';
        if (parentAStr) {
          prompt = `A official high-quality full-body Pokémon illustration of "${name}" (${nameEn}), a creative fusion of ${parentAStr}${parentBStr}. It is a custom ${types.join('/')}-type Pokémon. Ability: ${ability}. Description: ${description}. It must be centered against a clean, plain solid white background in the style of official Pokémon Ken Sugimori artwork, with clean elegant line art, vibrant and soft anime cell shading, high-definition digital render, looking epic and highly detailed, 8k resolution.`;
        }
      }

      let dataUrl: string | null = null;
      let lastErrorMsg = '';

      // Try High-Quality Image Generation (gemini-3.1-flash-image) first
      try {
        console.log(`Generating image for ${name} (${nameEn}) with prompt: ${prompt} using gemini-3.1-flash-image`);
        const response = await generateContentWithRetry({
          model: 'gemini-3.1-flash-image',
          contents: {
            parts: [
              {
                text: prompt,
              },
            ],
          },
          config: {
            imageConfig: {
              aspectRatio: '1:1',
              imageSize: '1K',
            },
          },
        });

        if (response && response.candidates && response.candidates[0]?.content?.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData && part.inlineData.data) {
              dataUrl = `data:image/png;base64,${part.inlineData.data}`;
              break;
            }
          }
        }
      } catch (geminiError: any) {
        lastErrorMsg = geminiError.message || JSON.stringify(geminiError);
        console.warn('High-quality image generation failed, trying gemini-3.1-flash-lite-image fallback:', lastErrorMsg);
      }

      // Fallback to gemini-3.1-flash-lite-image if high-quality failed or didn't return data
      if (!dataUrl) {
        try {
          console.log(`Trying fallback image generation with gemini-3.1-flash-lite-image...`);
          const response = await generateContentWithRetry({
            model: 'gemini-3.1-flash-lite-image',
            contents: {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
            config: {
              imageConfig: {
                aspectRatio: '1:1',
              },
            },
          });

          if (response && response.candidates && response.candidates[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
              if (part.inlineData && part.inlineData.data) {
                dataUrl = `data:image/png;base64,${part.inlineData.data}`;
                break;
              }
            }
          }
        } catch (geminiError: any) {
          lastErrorMsg = geminiError.message || JSON.stringify(geminiError);
          console.error('Gemini image fallback also failed:', lastErrorMsg);
        }
      }

      if (!dataUrl) {
        if (
          lastErrorMsg.includes('quota') || 
          lastErrorMsg.includes('RESOURCE_EXHAUSTED') || 
          lastErrorMsg.includes('limit') || 
          lastErrorMsg.includes('billing')
        ) {
          return res.status(402).json({
            error: 'AI原画熔铸炉需要「高级/付费」API密钥。当前使用的是免费版密钥，每日图片生成配额为0。请点击右上角「设置 (Settings) > 密钥管理 (Secrets)」选择或绑定已开启计费的付费 API Key。暂未配置的话，您依然可以完美保存并查看该宝可梦！'
          });
        }
        throw new Error(lastErrorMsg || 'Could not generate image from Gemini image models.');
      }

      res.json({ imageUrl: dataUrl });
    } catch (error: any) {
      console.error('Error in /api/pokemon-generate-image:', error);
      res.status(500).json({ error: error.message || 'Failed to generate image' });
    }
  });

  // API Route - Pokemon Move Sets deep query
  app.post('/api/pokemon-moves', async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API is not configured. Please add GEMINI_API_KEY in Settings > Secrets.',
        });
      }

      const { name, id, types } = req.body;
      if (!name) {
        return res.status(400).json({ error: 'Pokemon name is required' });
      }

      const isCustom = id < 0;
      const typeStr = types ? types.join(', ') : 'Normal';

      const systemInstruction = `You are a legendary Pokemon scholar and battle mechanics expert.
Generate a comprehensive, accurate, and strategically interesting list of moves for the specified Pokémon: ${name} (ID: ${id}, Types: ${typeStr}).
If the Pokémon is standard (from existing games), output actual canonical moves it can learn in modern generations (Gen 8 or 9).
If the Pokémon is custom/fan-made (isCustom: ${isCustom}), invent highly creative, balanced, and thematic moves that perfectly match its elemental types, theme, and description.

Strictly categorize moves into three lists:
1. levelUp: Moves learned by leveling up (provide levels from 1 to 100).
2. tutor: Moves taught by a move tutor (special tutoring moves).
3. tmHm: Moves learned via TM/HM (Technical Machines / Hidden Machines).

For each move:
- Name must be the official Chinese move name (e.g. "十万伏特", "喷射火焰", "地震").
- NameEn is the English name (e.g. "Thunderbolt", "Flamethrower", "Earthquake").
- Type is one of the 18 standard types (Normal, Fire, Water, Grass, Electric, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon, Steel, Fairy, Dark).
- Category must be: "物理" (Physical), "特殊" (Special), or "变化" (Status).
- Power and Accuracy can be numbers (as strings, e.g. "90", "100") or "-" if not applicable.
- Description must be a short Chinese sentence summarizing its effect in battle.`;

      const response = await generateContentWithRetry({
        model: 'gemini-3.5-flash',
        contents: `Generate a moves database for Pokemon: ${name} (ID: ${id}, Types: ${typeStr}).`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              levelUp: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: 'Chinese move name (e.g. 喷射火焰)' },
                    nameEn: { type: Type.STRING, description: 'English move name (e.g. Flamethrower)' },
                    type: { type: Type.STRING, description: 'Move type' },
                    category: { type: Type.STRING, description: 'Category: 物理, 特殊, 变化' },
                    power: { type: Type.STRING, description: 'Power: number or "-"' },
                    accuracy: { type: Type.STRING, description: 'Accuracy: number or "-"' },
                    pp: { type: Type.INTEGER, description: 'PP (5-40)' },
                    level: { type: Type.INTEGER, description: 'Level learned (1-100)' },
                    description: { type: Type.STRING, description: 'Short Chinese battle effect description' }
                  },
                  required: ['name', 'nameEn', 'type', 'category', 'power', 'accuracy', 'pp', 'level', 'description']
                }
              },
              tutor: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    nameEn: { type: Type.STRING },
                    type: { type: Type.STRING },
                    category: { type: Type.STRING },
                    power: { type: Type.STRING },
                    accuracy: { type: Type.STRING },
                    pp: { type: Type.INTEGER },
                    description: { type: Type.STRING }
                  },
                  required: ['name', 'nameEn', 'type', 'category', 'power', 'accuracy', 'pp', 'description']
                }
              },
              tmHm: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    nameEn: { type: Type.STRING },
                    type: { type: Type.STRING },
                    category: { type: Type.STRING },
                    power: { type: Type.STRING },
                    accuracy: { type: Type.STRING },
                    pp: { type: Type.INTEGER },
                    tmLabel: { type: Type.STRING, description: 'TM number, e.g. TM24, HM02' },
                    description: { type: Type.STRING }
                  },
                  required: ['name', 'nameEn', 'type', 'category', 'power', 'accuracy', 'pp', 'tmLabel', 'description']
                }
              }
            },
            required: ['levelUp', 'tutor', 'tmHm']
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Empty response from model');
      }

      const movesData = JSON.parse(responseText.trim());
      res.json(movesData);
    } catch (error: any) {
      console.error('Error in /api/pokemon-moves:', error);
      res.status(500).json({ error: error.message || 'Error generating moves' });
    }
  });

  // Serve static assets or mount Vite dev server
  if (process.env.NODE_ENV !== 'production') {
    console.log('Mounting Vite dev server middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Full-stack Pokemon App running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal error starting server:', err);
});
