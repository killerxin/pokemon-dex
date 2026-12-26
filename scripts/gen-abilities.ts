/**
 * Generate authoritative ability data from PokeAPI.
 * Output:
 *   src/data/pokemonAbilities.ts  POKEMON_ABILITIES: id -> [{ slug, isHidden }]
 *   src/data/abilityDesc.ts       ABILITY_DESC: slug -> official zh-Hans explanation
 *
 * The UI previously rendered only a single ability and relied on Gemini (or a
 * keyword "guess" fallback) for the explanation — which is why explanations were
 * wrong when Gemini was unavailable. We now bake the OFFICIAL PokeAPI Chinese
 * ability text locally, so every ability (including Hidden Abilities) shows the
 * correct, deterministic explanation with zero token cost and no network call.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_ABIL = path.join(__dirname, '..', 'src', 'data', 'pokemonAbilities.ts');
const OUT_DESC = path.join(__dirname, '..', 'src', 'data', 'abilityDesc.ts');
const MAX_ID = 1025;
const CONCURRENCY = 16;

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

function toSim(s?: string): string {
  if (!s) return '';
  let o = s;
  for (const c of o) if (TRAD_TO_SIM[c]) o = o.split(c).join(TRAD_TO_SIM[c]);
  return o;
}

function cleanFlavor(s: string): string {
  let out = s.replace(/\\f/g, ' ').replace(/\n/g, ' ').replace(/\u3000/g, ' ').replace(/\s+/g, ' ').trim();
  out = toSim(out);
  if (/[一-鿿]/.test(out)) {
    out = out.replace(/\s*([，。！？、：；])\s*/g, '$1');
    out = out.replace(/([一-鿿])\s+([一-鿿])/g, '$1$2');
  }
  return out;
}

async function fetchJson(url: string): Promise<any | null> {
  for (let a = 0; a <= 4; a++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'pokemon-dex-gen/1.0' } });
      if (r.status === 429) { await new Promise(s => setTimeout(s, 800 * (a + 1))); continue; }
      if (!r.ok) return null;
      return await r.json();
    } catch (e) {
      await new Promise(s => setTimeout(s, 500 * (a + 1)));
    }
  }
  return null;
}

function parseAbil(): { abil: Record<number, { slug: string; isHidden: boolean }[]>; desc: Record<string, string> } {
  const abil: Record<number, { slug: string; isHidden: boolean }[]> = {};
  const desc: Record<string, string> = {};
  if (fs.existsSync(OUT_ABIL)) {
    const m = fs.readFileSync(OUT_ABIL, 'utf8').match(/export const POKEMON_ABILITIES[\s\S]*?=\s*\{([\s\S]*?)\};/);
    if (m) for (const e of m[1].matchAll(/(\d+):\s*\[([^\]]*)\]/g)) {
      abil[+e[1]] = [...e[2].matchAll(/\{\s*slug:\s*'([^']+)',\s*isHidden:\s*(true|false)\s*\}/g)]
        .map(x => ({ slug: x[1], isHidden: x[2] === 'true' }));
    }
  }
  if (fs.existsSync(OUT_DESC)) {
    const m = fs.readFileSync(OUT_DESC, 'utf8').match(/export const ABILITY_DESC[\s\S]*?=\s*\{([\s\S]*?)\};/);
    if (m) for (const e of m[1].matchAll(/'([^']+)':\s*'([^']*)'/g)) desc[e[1]] = e[2].replace(/\\'/g, "'");
  }
  return { abil, desc };
}

async function main() {
  const base = parseAbil();
  const abilMap = { ...base.abil };
  const descMap = { ...base.desc };
  const slugSet = new Set<string>();

  // Phase 1: per-pokemon abilities
  const tasks1: (() => Promise<void>)[] = [];
  for (let id = 1; id <= MAX_ID; id++) {
    tasks1.push(async () => {
      if (abilMap[id]) return;
      const j = await fetchJson(`https://pokeapi.co/api/v2/pokemon/${id}`);
      if (!j) return;
      const list: {slug: string; isHidden:boolean}[] = (j.abilities || []).map((a: any) => ({ slug: a.ability.name, isHidden: !!a.is_hidden }));
      abilMap[id] = list;
      list.forEach(a => slugSet.add(a.slug));
    });
  }
  let idx = 0;
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    while (idx < tasks1.length) { const cur = idx++; await tasks1[cur](); }
  }));

  // Phase 2: ability descriptions (zh-Hans)
  const slugs = [...slugSet];
  const tasks2: (() => Promise<void>)[] = [];
  for (const slug of slugs) {
    tasks2.push(async () => {
      if (descMap[slug]) return;
      const j = await fetchJson(`https://pokeapi.co/api/v2/ability/${slug}`);
      if (!j) return;
      const entries: any[] = j.flavor_text_entries || [];
      const zh = entries.filter((e: any) => e.language.name === 'zh-hans');
      const pick = zh[0] || entries.find((e: any) => e.language.name === 'zh-hant') || entries.find((e: any) => e.language.name === 'en');
      if (pick) descMap[slug] = cleanFlavor(pick.flavor_text);
    });
  }
  idx = 0;
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    while (idx < tasks2.length) { const cur = idx++; await tasks2[cur](); }
  }));

  const sortedIds = Object.keys(abilMap).map(Number).sort((a, b) => a - b);
  const la: string[] = [
    '// AUTO-GENERATED by scripts/gen-abilities.ts',
    '// Real abilities per species (incl. Hidden Abilities) from PokeAPI.',
    '// Do NOT edit by hand — re-run the generator to refresh.',
    'export const POKEMON_ABILITIES: { [id: number]: { slug: string; isHidden: boolean }[] } = {',
  ];
  for (const id of sortedIds) {
    const arr = abilMap[id].map(a => `{ slug: '${a.slug}', isHidden: ${a.isHidden} }`).join(', ');
    la.push(`  ${id}: [${arr}],`);
  }
  la.push('};', '');
  fs.writeFileSync(OUT_ABIL, la.join('\n'), 'utf8');

  const sortedSlugs = Object.keys(descMap).sort();
  const ld: string[] = [
    '// AUTO-GENERATED by scripts/gen-abilities.ts',
    '// Official Simplified-Chinese (zh-Hans) ability explanations from PokeAPI.',
    '// Used by the detail page so ability explanations are always correct & local.',
    '// Do NOT edit by hand — re-run the generator to refresh.',
    'export const ABILITY_DESC: { [slug: string]: string } = {',
  ];
  for (const s of sortedSlugs) {
    const v = descMap[s].replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    ld.push(`  '${s}': '${v}',`);
  }
  ld.push('};', '');
  fs.writeFileSync(OUT_DESC, ld.join('\n'), 'utf8');

  console.log(`Wrote ${sortedIds.length} species abilities + ${sortedSlugs.length} ability descriptions`);
}

main();
