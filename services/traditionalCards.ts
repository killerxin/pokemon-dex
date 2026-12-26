import type { Card, Printing } from '../src/types/card.js';

// CardCorpus (CC BY 4.0). Use its Traditional Chinese catalog only.
// The species index includes TAG TEAM partners. "forms" repeats the same cards.
const root = 'https://pokemon.cardcorpus.com/v1/';
const catalog = 'zh-hant';
const language = 'zh-Hant';
type SetRef = { id: string; name: string; code: string; language: string };
type PrintRef = {
  set: string;
  id: string;
  name: string;
  number: { short: string };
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
async function read<T>(path: string): Promise<T> {
  const existing = cache.get(path);
  if (existing && existing.expires > Date.now()) return existing.result as Promise<T>;
  const result = fetch(root + path + '.json', { signal: AbortSignal.timeout(10000) }).then((res) => {
    if (!res.ok) throw Error('繁中卡库未响应');
    return res.json() as Promise<T>;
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
  if (!rarity) return;
  return (
    rarity?.match(/\(([A-Z]+)\)$/)?.[1] ||
    { Promo: '特典', Common: 'C', Uncommon: 'U', Rare: 'R', 'Holo Rare': '闪卡' }[rarity] ||
    rarity
  );
}
async function records(id: number): Promise<PrintRow[]> {
  const [index, data] = await Promise.all([
    read<{ catalog: string; sets: SetRef[] }>('sets/' + catalog),
    read<{ catalog: string; dex: number; cards: RecordCard[] }>('pokemon-cards/' + catalog + '/' + id),
  ]);
  if (
    index.catalog !== catalog ||
    data.catalog !== catalog ||
    data.dex !== id ||
    !Array.isArray(index.sets) ||
    !Array.isArray(data.cards)
  )
    throw Error('繁中索引不符');
  const sets = new Map(
    index.sets
      .filter(
        (s) =>
          s.language === language &&
          /^zh-hant\/[a-z0-9-]+$/.test(s.id) &&
          /^[a-zA-Z0-9.-]{1,25}$/.test(s.code),
      )
      .map((s) => [s.id, s]),
  );
  const unique = new Map<string, PrintRow>();
  for (const ref of data.cards) {
    const set = sets.get(ref.set);
    if (
      !set ||
      ref.language !== language ||
      ref.cardType !== 'pokemon' ||
      !ref.species?.some((s) => s.id === id) ||
      !ref.name ||
      !ref.number?.short ||
      !/^[a-zA-Z0-9.-]{1,60}$/.test(ref.id)
    )
      continue;
    // Separate printings sometimes share a printed number, e.g. M-P 037.
    const key = set.code + ':' + ref.id;
    const image = ref.picture?.front?.image;
    const card: Card = {
      id: key,
      name: ref.name,
      number: ref.number.short,
      set: set.code,
      setName: set.name,
      rarity: rarityLabel(ref.rarity),
      image:
        image && /^[0-9a-f]{32}$/.test(image)
          ? 'https://img.cardcorpus.com/s1/960/' + image + '.avif'
          : undefined,
    };
    if (!unique.has(key) || card.image) unique.set(key, { card, ref, set });
  }
  // Older sets sometimes have an English title in the Traditional Chinese catalog.
  // Use an unambiguous bilingual match only for filtering. Keep the printed record intact.
  const rows = [...unique.values()].reverse();
  const local = new Map<string, string>();
  for (const { ref } of rows) {
    if (!ref.englishName || !/\p{Script=Han}/u.test(ref.name)) continue;
    const previous = local.get(ref.englishName);
    local.set(ref.englishName, previous === undefined || previous === ref.name ? ref.name : '');
  }
  for (const { card, ref } of rows) {
    if (ref.englishName)
      card.alias = ref.name === ref.englishName ? local.get(ref.name) || undefined : ref.englishName;
  }
  return rows;
}

export async function traditionalList(id: number) {
  const rows = await records(id);
  return { list: rows.map((row) => row.card), more: false };
}
const labels: Record<string, string> = {
  Grass: '草',
  Fire: '火',
  Water: '水',
  Lightning: '雷',
  Psychic: '超',
  Fighting: '鬥',
  Darkness: '惡',
  Metal: '鋼',
  Dragon: '龍',
  Colorless: '無',
  Fairy: '妖',
  Basic: '基礎',
  'Stage 1': '1階進化',
  'Stage 2': '2階進化',
  Stage1: '1階進化',
  Stage2: '2階進化',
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
export async function traditionalDetail(id: number, key: string): Promise<Printing> {
  const row = (await records(id)).find((r) => r.card.id === key);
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
  const data = await read<{ set: { id: string }; cards: (PrintRef & { text: CardText })[] }>(path).catch(
    () => undefined,
  );
  if (data?.set?.id !== set.id || !Array.isArray(data.cards)) return base;
  const match = data.cards.find(
    (c) => c.id === ref.id && c.set === set.id && c.number?.short === card.number && c.name === ref.name,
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
