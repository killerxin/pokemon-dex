/**
 * Incremental fix for src/data/descriptions.ts.
 *
 * PokeAPI ships Simplified-Chinese (zh-Hans) flavor text for ~722 species, but
 * falls back to English for the rest (mostly Gen 2–11 + Gen 9 Paldea). Instead
 * of leaving those entries in English, we assemble a Chinese fallback from data
 * that ALREADY exists in the same `pokemon-species/{id}` response — no extra
 * network round-trips, no LLM/token cost:
 *   - names[zh-hans]        -> official Simplified-Chinese name
 *   - genera[zh-hans]       -> Chinese genus (e.g. 叶子宝可梦)
 *   - generation.name       -> debut generation (e.g. 第二世代)
 *
 * Chinese entries are left untouched except for a local cleanFlavor pass that
 * strips stray spaces PokeAPI pads around CJK punctuation / between Han chars.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'src', 'data', 'descriptions.ts');

// Traditional -> Simplified normalization (subset relevant to Pokédex text).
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

function pickGenus(j: any): string {
  const arr: any[] = j.genera || [];
  const z = arr.find((g: any) => g.language.name === 'zh-hans');
  if (z) return toSim(z.genus);
  const t = arr.find((g: any) => g.language.name === 'zh-hant');
  if (t) return toSim(t.genus);
  return '宝可梦';
}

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
  let out = s.replace(/\\f/g, ' ').replace(/\n/g, ' ').replace(/\u3000/g, ' ').replace(/\s+/g, ' ').trim();
  for (const c of out) if (TRAD_TO_SIM[c]) out = out.split(c).join(TRAD_TO_SIM[c]);
  if (/[一-鿿]/.test(out)) {
    out = out.replace(/\s*([，。！？、：；])\s*/g, '$1');
    out = out.replace(/([一-鿿])\s+([一-鿿])/g, '$1$2');
  }
  return out;
}

async function fetchFallback(id: number): Promise<string | null> {
  for (let a = 0; a <= 4; a++) {
    try {
      const r = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`, {
        signal: AbortSignal.timeout(15000),
        headers: { 'User-Agent': 'pokemon-dex-gen/1.0' },
      });
      if (r.status === 429) { await new Promise(s => setTimeout(s, 800 * (a + 1))); continue; }
      if (!r.ok) return null;
      const j = await r.json();
      const genus = pickGenus(j), name = pickName(j), gen = pickGen(j);
      if (name && genus) {
        return gen ? `${name}是首次登场于${gen}世代的${genus}。` : `${name}是一只${genus}。`;
      }
      return null;
    } catch (e) {
      await new Promise(s => setTimeout(s, 500 * (a + 1)));
    }
  }
  return null;
}

const hasCJK = (s: string) => /[一-鿿]/.test(s);

async function main() {
  const txt = fs.readFileSync(OUT, 'utf8');
  const lines = txt.split('\n');
  const entryRe = /^(\s*)(\d+):\s*'(.*)',\s*$/;

  const enIds: number[] = [];
  for (const ln of lines) {
    const m = ln.match(entryRe);
    if (!m) continue;
    const val = m[3].replace(/\\'/g, "'");
    if (!hasCJK(val)) enIds.push(+m[2]);
  }
  console.log('english entries to fix:', enIds.length);

  const fix: Record<number, string> = {};
  let idx = 0;
  const pool = Array.from({ length: 16 }, async () => {
    while (idx < enIds.length) {
      const id = enIds[idx++];
      const fb = await fetchFallback(id);
      if (fb) fix[id] = fb;
      else console.error('fallback failed for', id);
    }
  });
  await Promise.all(pool);
  console.log('fixed count:', Object.keys(fix).length);

  const out: string[] = [];
  for (const ln of lines) {
    const m = ln.match(entryRe);
    if (!m) { out.push(ln); continue; }
    const id = +m[2];
    const raw = m[3];
    if (fix[id] !== undefined) {
      const esc = fix[id].replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      out.push(`${m[1]}${id}: '${esc}',`);
    } else {
      const real = raw.replace(/\\'/g, "'");
      if (hasCJK(real)) {
        const cleaned = cleanFlavor(real);
        const esc = cleaned.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        out.push(`${m[1]}${id}: '${esc}',`);
      } else {
        out.push(ln); // english but unfixed — keep as-is
      }
    }
  }
  fs.writeFileSync(OUT, out.join('\n'), 'utf8');
  console.log('rewrote', OUT);
}

main();
