/**
 * Generate authoritative Pokédex flavor text from PokeAPI.
 * Output: src/data/descriptions.ts  (AUTO_DESCRIPTIONS: Record<number, string>)
 *
 * PokeAPI ships Simplified-Chinese (zh-Hans) flavor text for most species, so we
 * capture the official Chinese Pokédex entry (preferring the most recent game
 * version). Species without a zh-Hans entry fall back to the official English
 * text, so every species still gets a real description instead of the template.
 *
 * This is a build-time, token-free step (no LLM calls) — it bakes static data
 * the frontend can render synchronously, eliminating the async "flash" too.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'src', 'data', 'descriptions.ts');
const MAX_ID = 1025;
const CONCURRENCY = 16;
const RETRIES = 4;

// Approximate release recency so we prefer newer game Pokédex text.
const VERSION_RANK: { [v: string]: number } = {
  'scarlet': 40, 'violet': 40,
  'legends-arceus': 39,
  'brilliant-diamond': 38, 'shining-pearl': 38,
  'sword': 37, 'shield': 37,
  'ultra-sun': 36, 'ultra-moon': 36,
  'sun': 35, 'moon': 35,
  'omega-ruby': 34, 'alpha-sapphire': 34,
  'x': 33, 'y': 33,
  'black-2': 32, 'white-2': 32,
  'black': 31, 'white': 31,
  'heartgold': 30, 'soulsilver': 30,
  'platinum': 29,
  'diamond': 28, 'pearl': 28,
  'emerald': 27,
  'firered': 26, 'leafgreen': 26,
  'ruby': 25, 'sapphire': 25,
  'crystal': 24,
  'gold': 23, 'silver': 23,
  'yellow': 22,
  'red': 21, 'blue': 21,
};

// Minimal Traditional -> Simplified normalization for known PokeAPI zh-Hans holdovers.
const TRAD_TO_SIM: { [c: string]: string } = {
  '負': '负', '鐵': '铁', '蘋': '苹', '裡': '里', '裏': '里', '來': '来',
  '個': '个', '們': '们', '這': '这', '與': '与', '後': '后', '處': '处',
  '點': '点', '國': '国', '東': '东', '車': '车', '貓': '猫', '飛': '飞',
  '雲': '云', '畫': '画', '馬': '马', '風': '风', '鳥': '鸟', '魚': '鱼',
  '長': '长', '門': '门', '間': '间', '題': '题', '實': '实', '學': '学',
  '覺': '觉', '愛': '爱', '爾': '尔', '獅': '狮', '龍': '龙', '龜': '龟',
  '電': '电', '視': '视', '體': '体', '參': '参', '觀': '观', '過': '过',
  '說': '说', '話': '话', '語': '语', '請': '请', '對': '对', '從': '从',
  '兩': '两', '無': '无', '開': '开', '關': '关', '類': '类', '蘭': '兰',
  '態': '态', '夢': '梦', '應': '应', '產': '产', '當': '当', '讓': '让',
  '禮': '礼', '內': '内', '報': '报', '導': '导', '歲': '岁', '歷': '历',
  '製': '制', '銀': '银', '錢': '钱', '鐘': '钟', '專': '专', '將': '将',
  '劍': '剑', '頭': '头', '殼': '壳', '變': '变',
};

// Debut-generation Chinese names, used for the no-flavor-text fallback.
const GEN_ZH: { [k: string]: string } = {
  'generation-i': '第一', 'generation-ii': '第二', 'generation-iii': '第三',
  'generation-iv': '第四', 'generation-v': '第五', 'generation-vi': '第六',
  'generation-vii': '第七', 'generation-viii': '第八', 'generation-ix': '第九',
};

function toSim(s?: string): string {
  if (!s) return '';
  let o = s;
  for (const c of o) if (TRAD_TO_SIM[c]) o = o.split(c).join(TRAD_TO_SIM[c]);
  return o;
}

// Chinese genus (classification) from the same species response — zh-Hans first,
// then zh-Hant normalized to Simplified. Falls back to a generic label.
function pickGenus(j: any): string {
  const arr: any[] = j.genera || [];
  const z = arr.find((g: any) => g.language.name === 'zh-hans');
  if (z) return toSim(z.genus);
  const t = arr.find((g: any) => g.language.name === 'zh-hant');
  if (t) return toSim(t.genus);
  return '宝可梦';
}

// Official Simplified-Chinese name from the species response.
function pickName(j: any): string {
  const arr: any[] = j.names || [];
  const z = arr.find((n: any) => n.language.name === 'zh-hans');
  if (z) return toSim(z.name);
  const t = arr.find((n: any) => n.language.name === 'zh-hant');
  if (t) return toSim(t.name);
  return j.name || '这只宝可梦';
}

function pickGen(j: any): string {
  const name = j.generation && j.generation.name;
  return GEN_ZH[name] || '';
}

function cleanFlavor(s: string): string {
  let out = s.replace(/\\f/g, ' ').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
  for (const c of out) {
    if (TRAD_TO_SIM[c]) out = out.split(c).join(TRAD_TO_SIM[c]);
  }
  // PokeAPI pads zh-Hans text with spaces at line breaks. For CJK text, drop
  // spaces around Chinese punctuation and between two Chinese characters.
  // (English fallback text has no CJK chars, so it is left untouched.)
  if (/[一-鿿]/.test(out)) {
    out = out.replace(/\s*([，。！？、：；])\s*/g, '$1');
    out = out.replace(/([一-鿿])\s+([一-鿿])/g, '$1$2');
  }
  return out;
}

async function fetchSpecies(id: number): Promise<string | null> {
  let lastErr: unknown = null;
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      const r = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`, {
        signal: AbortSignal.timeout(15000),
        headers: { 'User-Agent': 'pokemon-dex-gen/1.0' },
      });
      if (r.status === 429) {
        await new Promise(res => setTimeout(res, 800 * (attempt + 1)));
        lastErr = '429';
        continue;
      }
      if (!r.ok) return null;
      const j = await r.json();
      const entries: any[] = j.flavor_text_entries || [];
      // Prefer zh-Hans; fall back to English if a species has no Chinese text.
      const pick = (lang: string): string | null => {
        const list = entries.filter((e: any) => e.language.name === lang);
        if (list.length === 0) return null;
        let best = list[list.length - 1];
        let bestRank = VERSION_RANK[best.version.name] ?? -1;
        for (const e of list) {
          const rank = VERSION_RANK[e.version.name] ?? -1;
          if (rank > bestRank) { best = e; bestRank = rank; }
        }
        return cleanFlavor(best.flavor_text);
      };
      const zh = pick('zh-hans');
      if (zh) return zh;
      // No official Chinese flavor text. Assemble a Chinese fallback from data
      // already in this response (name / genus / generation) instead of English.
      const genus = pickGenus(j);
      const name = pickName(j);
      const gen = pickGen(j);
      if (name && genus) {
        return gen ? `${name}是首次登场于${gen}世代的${genus}。` : `${name}是一只${genus}。`;
      }
      return pick('en');
    } catch (e) {
      lastErr = e;
      await new Promise(res => setTimeout(res, 500 * (attempt + 1)));
    }
  }
  console.error(`species ${id} failed after retries (${String(lastErr)})`);
  return null;
}

async function runPool(tasks: (() => Promise<void>)[]) {
  let idx = 0;
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (idx < tasks.length) {
      const cur = idx++;
      await tasks[cur]();
    }
  });
  await Promise.all(workers);
}

async function main() {
  // Reuse existing Chinese entries so a re-run is incremental (no 429 storm)
  // and never loses data if a request fails mid-run.
  const base: Record<number, string> = {};
  if (fs.existsSync(OUT)) {
    for (const ln of fs.readFileSync(OUT, 'utf8').split('\n')) {
      const m = ln.match(/^\s*(\d+):\s*'(.*)',\s*$/);
      if (m) base[+m[1]] = m[2].replace(/\\'/g, "'");
    }
  }
  const map: Record<number, string> = {};
  const tasks: (() => Promise<void>)[] = [];
  for (let id = 1; id <= MAX_ID; id++) {
    tasks.push(async () => {
      const old = base[id];
      if (old && /[一-鿿]/.test(old)) { map[id] = old; return; }
      const desc = await fetchSpecies(id);
      if (desc) map[id] = desc;
      else if (old) map[id] = old; // keep previous value on failure
    });
  }
  await runPool(tasks);

  const sortedIds = Object.keys(map).map(Number).sort((a, b) => a - b);
  const lines: string[] = [];
  lines.push('// AUTO-GENERATED by scripts/gen-descriptions.ts');
  lines.push('// Official Simplified-Chinese (zh-Hans) Pokédex flavor text from PokeAPI (most-recent');
  lines.push('// version preferred). Species without zh-Hans fall back to English. Replaces the template.');
  lines.push('// Do NOT edit by hand — re-run the generator to refresh.');
  lines.push('export const AUTO_DESCRIPTIONS: { [id: number]: string } = {');
  for (const id of sortedIds) {
    const esc = map[id].replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    lines.push(`  ${id}: '${esc}',`);
  }
  lines.push('};');
  lines.push('');

  fs.writeFileSync(OUT, lines.join('\n'), 'utf8');
  console.log(`Wrote ${sortedIds.length} descriptions to ${OUT}`);
}

main();
