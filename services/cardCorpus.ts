import type { Card, Language, Page, Printing } from '../src/types/card.js';

// CardCorpus (CC BY 4.0). An international promo may contain several languages
// inside one catalog. Verify the language of each printed card separately.
// The species index includes TAG TEAM partners. "forms" repeats the same cards.
const root = 'https://pokemon.cardcorpus.com/v1/';
const catalogs = {
  TC: ['zh-hant', 'zh-Hant'],
  CS: ['zh-hans', 'zh-Hans'],
  JA: ['japanese', 'ja'],
  EN: ['english', 'en'],
} as const;
type SetRef = { id: string; name: string; code?: string; language: string };
type Index = { catalog: string; sets: SetRef[] };
type Species = { catalog: string; dex: number; cards: RecordCard[] };
type PrintRef = {
  set: string;
  id: string;
  name: string;
  number?: { short?: string; printed?: string };
};
type RecordCard = PrintRef & {
  englishName?: string;
  cardType: string;
  language: string;
  species?: { id: number }[];
  rarity?: string;
  credit?: string;
  released?: { date: string; inferred?: boolean };
  picture?: { front?: { image?: string } };
};
type Effect = { type: string; value?: string };
type Move = { name: string; damage?: string; text?: string; cost?: string[]; label?: string };
type CardText = {
  kind: string;
  hp?: number;
  stage?: string;
  types?: string[];
  abilities?: Move[];
  attacks?: Move[];
  rules?: Move[];
  weakness?: Effect[];
  resistance?: Effect[];
  retreat?: number;
};
type PrintRow = { card: Card; ref: RecordCard; set: SetRef };

// Detail and list requests share the same validated species lookup. Bound memory
// use on long-lived servers and drop failed requests so retry is immediate.
const cache = new Map<string, { expires: number; result: Promise<unknown> }>();
async function read<T>(path: string, valid: (data: T) => boolean): Promise<T> {
  const existing = cache.get(path);
  if (existing && existing.expires > Date.now()) return existing.result as Promise<T>;
  const result = fetch(root + path + '.json', { signal: AbortSignal.timeout(10000) }).then(async (res) => {
    if (!res.ok) throw Error('卡库未响应');
    const data: T = await res.json();
    if (!data || !valid(data)) throw Error('卡库索引不符');
    return data;
  });
  if (cache.size >= 64) {
    const oldest = cache.keys().next();
    if (!oldest.done) cache.delete(oldest.value);
  }
  cache.set(path, { expires: Date.now() + 900000, result });
  try {
    return await result;
  } catch (error) {
    if (cache.get(path)?.result === result) cache.delete(path);
    throw error;
  }
}

function rarityLabel(rarity?: string) {
  if (!rarity || typeof rarity !== 'string') return;
  return (
    rarity?.match(/\(([A-Z]+)\)$/)?.[1] ||
    { Promo: '特典', Common: 'C', Uncommon: 'U', Rare: 'R', 'Holo Rare': '闪卡' }[rarity] ||
    rarity
  );
}
async function records(id: number, lang: Language): Promise<PrintRow[]> {
  const [catalog, language] = catalogs[lang];
  const [index, data] = await Promise.all([
    read<Index>(
      'sets/' + catalog,
      (row) => row.catalog === catalog && Array.isArray(row.sets) && row.sets.length > 0,
    ),
    read<Species>(
      'pokemon-cards/' + catalog + '/' + id,
      (row) => row.catalog === catalog && row.dex === id && Array.isArray(row.cards),
    ),
  ]);
  const sets = new Map(
    index.sets
      .filter(
        (s) =>
          s?.language === language &&
          typeof s.name === 'string' &&
          s.name &&
          typeof s.id === 'string' &&
          s.id.startsWith(catalog + '/') &&
          /^[a-z0-9-]{1,110}$/.test(s.id.slice(catalog.length + 1)),
      )
      .map((s) => [s.id, s]),
  );
  const codes = new Map<string, number>();
  for (const set of sets.values()) if (set.code) codes.set(set.code, (codes.get(set.code) || 0) + 1);
  const unique = new Map<string, PrintRow>();
  for (const ref of data.cards) {
    const set = sets.get(ref?.set);
    if (
      !set ||
      ref.language !== language ||
      ref.cardType !== 'pokemon' ||
      !Array.isArray(ref.species) ||
      !ref.species.some((s) => s?.id === id) ||
      typeof ref.name !== 'string' ||
      !ref.name ||
      typeof ref.id !== 'string' ||
      !/^[a-zA-Z0-9._-]{1,90}$/.test(ref.id)
    )
      continue;
    // Japanese releases may share a set code. A historic promo may have no
    // code or number at all. Never deduplicate by a display label.
    const code = typeof set.code === 'string' ? set.code : '';
    const key =
      lang === 'TC' && codes.get(code) === 1 && /^[a-z0-9.-]+$/i.test(code)
        ? code + ':' + ref.id
        : 'cc:' + set.id.slice(catalog.length + 1) + ':' + ref.id;
    const image = ref.picture?.front?.image;
    const card: Card = {
      id: key,
      name: ref.name,
      number: ref.number?.short ?? '',
      printedNumber: ref.number?.printed,
      set: code || set.name,
      setName: code ? set.name : undefined,
      rarity: rarityLabel(ref.rarity),
      image:
        image && /^[0-9a-f]{32}$/.test(image)
          ? 'https://img.cardcorpus.com/s1/960/' + image + '.avif'
          : undefined,
    };
    if (!unique.has(key) || card.image) unique.set(key, { card, ref, set });
  }
  // Some older sets only have an English title in the localized catalog.
  // Use an unambiguous bilingual match only for filtering. Keep the printed record intact.
  const rows = [...unique.values()].reverse();
  if (lang === 'EN') return rows;
  const local = new Map<string, string>();
  for (const { ref } of rows) {
    if (
      typeof ref.englishName !== 'string' ||
      !/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u.test(ref.name)
    )
      continue;
    const previous = local.get(ref.englishName);
    local.set(ref.englishName, previous === undefined || previous === ref.name ? ref.name : '');
  }
  for (const { card, ref } of rows) {
    if (ref.englishName)
      card.alias = ref.name === ref.englishName ? local.get(ref.name) || undefined : ref.englishName;
  }
  return rows;
}

export async function corpusList(id: number, lang: Language): Promise<Page> {
  const rows = await records(id, lang);
  return { list: rows.map((row) => row.card), more: false };
}
const labels: Record<string, string> = {
  Grass: '草',
  Fire: '火',
  Water: '水',
  Lightning: '雷',
  Psychic: '超',
  Fighting: '斗',
  Darkness: '恶',
  Metal: '钢',
  Dragon: '龙',
  Colorless: '无',
  Fairy: '妖',
  Basic: '基础',
  'Stage 1': '1阶进化',
  'Stage 2': '2阶进化',
  Stage1: '1阶进化',
  Stage2: '2阶进化',
};
const label = (s: string) => labels[s] ?? s;
function effects(list?: Effect[]) {
  return list?.map((e) => [label(e.type), e.value].filter(Boolean).join(' ')).join(' / ');
}
function describe(t: CardText) {
  return [...(t.abilities || []), ...(t.attacks || []), ...(t.rules || [])]
    .map((a) =>
      [a.label, a.cost?.map((s) => '【' + label(s) + '】').join(''), a.name, a.damage, a.text]
        .filter(Boolean)
        .join('  '),
    )
    .filter(Boolean)
    .join('\n\n');
}
export async function corpusDetail(id: number, lang: Language, key: string): Promise<Printing> {
  const row = (await records(id, lang)).find((r) => r.card.id === key);
  if (!row) throw Error('卡号不符');
  const { ref, card, set } = row;
  const path = 'text/' + set.id;
  const base: Printing = {
    ...card,
    source: root + 'sets/' + set.id + '.json',
    artist: ref.credit,
    released: ref.released?.inferred ? undefined : ref.released?.date,
  };
  // Some printings have a picture only. Never borrow text from another card.
  const data = await read<{ set: { id: string }; cards: (PrintRef & { text: CardText })[] }>(
    path,
    (row) => row.set?.id === set.id && Array.isArray(row.cards),
  ).catch(() => undefined);
  if (!data) return { ...base, textUnavailable: true };
  const match = data.cards.find(
    (c) =>
      c.id === ref.id && c.set === set.id && (c.number?.short ?? '') === card.number && c.name === ref.name,
  );
  const t = match?.text;
  if (t?.kind !== 'pokemon') return base;
  return {
    ...base,
    source: root + path + '.json',
    hp: t.hp,
    stage: t.stage && label(t.stage),
    element: t.types?.map(label).join(' / '),
    description: describe(t),
    weakness: effects(t.weakness),
    resistance: effects(t.resistance),
    retreat: t.retreat,
  };
}
