import { type Entry, partners, POKEMON_LIST, preview, statsOf } from './pokemon';
import type { PokemonStats } from '../types/pokemon';
import data from './formData.json';
import dynamaxRoster from './dynamax.json';
import regional from './regional.json';

type Ability = [string, boolean];
type Kind = 'mega' | 'regional' | 'gmax' | 'other';
type KnownRow = [number, string, Kind, number, string[], number[], number, number, Ability[]];
type KnownForm = {
  id: number;
  label: string;
  kind: Kind;
  generation: number;
  types: string[];
  stats: PokemonStats;
  height: number;
  weight: number;
  abilities: Ability[];
};
// These two have official illustrations and names only. They never inherit battle data.
interface AnnouncedForm {
  id: 'windychu' | 'wavychu';
  kind: 'winds';
  label: string;
  nameEn: string;
  generation: 10;
  source: string;
  types: [];
  description: string;
}
// Dynamax uses the normal illustration and base stats. It has no independent species or form ID.
type Dynamax = {
  kind: 'dmax';
  id: string;
  label: '极巨化';
  generation: 8;
  types: string[];
  stats: PokemonStats;
};
export type BattleForm = KnownForm | Dynamax;
export type DexForm = BattleForm | AnnouncedForm;
const roster = new Set(dynamaxRoster);
export function dynamaxOf(p: Entry): Dynamax | undefined {
  if (preview(p) || p.isCustom || !roster.has(p.id)) return;
  return { kind: 'dmax', id: 'dmax-' + p.id, label: '极巨化', generation: 8, types: p.types, stats: p.stats };
}
export function optionsFor(p: Entry): DexForm[] {
  const d = dynamaxOf(p);
  const choices = d ? [...formsOf(p), d] : [...formsOf(p)];
  const order = ['mega', 'gmax', 'dmax', 'regional', 'winds', 'other'];
  return choices.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
}
export const battleForms = (p: Entry) => optionsFor(p).filter((f) => f.kind !== 'winds');
const source = 'https://www.pokemon.co.jp/ex/winds_waves/sc/pokemon/202602_04/';
export const specialPikachu: AnnouncedForm[] = [
  {
    id: 'windychu',
    kind: 'winds',
    label: '风风皮卡弟',
    nameEn: 'Mr. Windychu',
    generation: 10,
    source,
    types: [],
    description: '戴着宽檐帽和太阳镜，身穿白底花衬衫。',
  },
  {
    id: 'wavychu',
    kind: 'winds',
    label: '波波皮卡妹',
    nameEn: 'Ms. Wavychu',
    generation: 10,
    source,
    types: [],
    description: '蓝色帽子上别着一朵粉色的花，身穿彩色花纹连衣裙。',
  },
];
const bySpecies = new Map<number, DexForm[]>();
for (const [id, rows] of Object.entries(data)) {
  const known = (rows as KnownRow[]).map(
    ([id, label, kind, generation, types, values, height, weight, abilities]) => ({
      id,
      label,
      kind,
      generation,
      types,
      stats: statsOf(values),
      height,
      weight,
      abilities,
    }),
  );
  bySpecies.set(Number(id), Number(id) === 25 ? [...specialPikachu, ...known] : known);
}
export const formsOf = (p: Entry): DexForm[] => (preview(p) || p.isCustom ? [] : (bySpecies.get(p.id) ?? []));
export function displayNames(p: Entry, f?: DexForm) {
  if (!f) return { title: p.name, subtitle: p.nameEn, full: p.name };
  if (f.kind === 'winds') return { title: f.label, subtitle: f.nameEn, full: f.label };
  const complete = f.label.includes(p.name);
  return {
    title: complete ? f.label : p.name,
    subtitle: complete ? p.nameEn : f.label,
    full: complete ? f.label : p.name + '（' + f.label + '）',
  };
}

export const modes = [
  [1, '全国图鉴', 'NATIONAL POKÉDEX'],
  [-10, '风与波图鉴', 'WINDS & WAVES'],
  [-1, '特殊形态图鉴', 'SPECIAL FORMS'],
  [-2, '我的收藏', 'FAVORITES'],
] as const;
// A regional dex may include returning species. Keep the number from that edition.
export const editions: [number, string, string][] = [
  [2, '关都', '红／绿／蓝／皮卡丘'],
  [26, '关都', 'Let’s Go！'],
  [3, '城都', '金／银／水晶版'],
  [7, '城都', '心金／魂银'],
  [4, '丰缘', '红宝石／蓝宝石／绿宝石'],
  [15, '丰缘', '欧米伽红宝石／阿尔法蓝宝石'],
  [5, '神奥', '钻石／珍珠'],
  [6, '神奥', '白金'],
  [8, '合众', '黑／白'],
  [9, '合众', '黑２／白２'],
  [12, '卡洛斯中央', 'Ｘ／Ｙ'],
  [13, '卡洛斯海岸', 'Ｘ／Ｙ'],
  [14, '卡洛斯山岳', 'Ｘ／Ｙ'],
  [16, '阿罗拉', '太阳／月亮'],
  [21, '阿罗拉', '究极之日／究极之月'],
  [27, '伽勒尔', '剑／盾'],
  [28, '铠岛', '铠之孤岛'],
  [29, '王冠雪原', '冠之雪原'],
  [30, '洗翠', '传说 阿尔宙斯'],
  [31, '帕底亚', '朱／紫'],
  [32, '北上', '碧之假面'],
  [33, '蓝莓', '蓝之圆盘'],
  [34, '密阿雷', '传说 Z-A'],
  [35, '异次元', '超次元爆涌'],
];
const orders = new Map<number, Map<number, number>>();
for (const [key, [start, ids]] of Object.entries(regional) as [string, [number, number[]]][]) {
  orders.set(Number(key), new Map(ids.map((id, i) => [id, start + i])));
}
export function dexNumber(dex: number, id: Entry['id']) {
  const n = typeof id === 'number' ? orders.get(dex)?.get(id) : undefined;
  return n === undefined ? undefined : '#' + String(n).padStart(3, '0');
}
const localNames: Record<number, string> = {
  16: '阿罗拉',
  21: '阿罗拉',
  27: '伽勒尔',
  28: '伽勒尔',
  29: '伽勒尔',
  30: '洗翠',
  31: '帕底亚',
};
export type Selection = { p: Entry; variant?: DexForm };
export const rowKey = (p: Entry, f?: DexForm) => (f ? 'form:' + f.id : p.id);
export type Row = Selection & { key: Entry['id']; number?: number };
export const normalizeName = (s: string) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s·・.:()'’‐‑–-]/g, '')
    .replace(/^nidoranf(?:emale)?$/, 'nidoran♀')
    .replace(/^nidoranm(?:ale)?$/, 'nidoran♂');
const base: Entry[] = [...POKEMON_LIST, ...partners];
type Filters = {
  query: string;
  gen: number;
  dex: number;
  types: string[];
  form: string;
  liked: boolean;
  favorites: Entry['id'][];
  sort: number;
  custom: Entry[];
};
const rank = ({ p, variant }: Row, sort: number) => {
  const stats = variant
    ? variant.kind === 'winds'
      ? undefined
      : variant.stats
    : preview(p)
      ? undefined
      : p.stats;
  return !stats
    ? -1
    : sort === 3
      ? Object.values(stats).reduce((a, b) => a + b, 0)
      : sort === 4
        ? stats.speed
        : stats.attack;
};
export function filterDex({ query, gen, dex, types, form, liked, favorites, sort, custom }: Filters): Row[] {
  const q = normalizeName(query).replace(/^#/, '');
  const digits = /^\d+$/.test(q);
  const order = orders.get(dex);
  const rows: Row[] = [];
  const favoritesSet = new Set(favorites);
  for (const p of [...custom, ...base]) {
    const number = preview(p) ? undefined : order ? order.get(p.id) : p.id;
    if (order && number === undefined) continue;
    if (digits && number !== Number(q)) continue;
    const variants = formsOf(p);
    const baseMatch =
      !q || digits || normalizeName(p.name).includes(q) || normalizeName(p.nameEn).includes(q);
    const add = (variant?: DexForm) => {
      const key = rowKey(p, variant);
      if (liked && !favoritesSet.has(key)) return;
      if (!types.every((t) => (variant?.types ?? p.types).includes(t))) return;
      rows.push({ p, variant, key, number });
    };
    const dynamic = form === 'dmax' || (form === 'all' && (liked || q.includes('极巨化')));
    if (dynamic) {
      const d = dynamaxOf(p);
      if (
        d &&
        (!gen || gen === 8) &&
        (baseMatch || (q.includes('极巨化') && ('极巨化' + p.name).includes(q)) || p.name + '极巨化' === q)
      )
        add(d);
    }
    if (form === 'dmax') continue;
    const normal = form === 'all';
    const preferred =
      order && !liked && localNames[dex]
        ? variants.find((f) => f.kind === 'regional' && f.label.startsWith(localNames[dex]))
        : undefined;
    if (normal && (!gen || gen === (preferred?.generation ?? p.generation)) && baseMatch) add(preferred);
    if (normal && gen !== 10 && !liked && (!q || digits)) continue;
    for (const f of variants) {
      if (normal && baseMatch && (f === preferred || (order && !liked))) continue;
      if (order && f.kind === 'winds') continue;
      if (gen && f.generation !== gen) continue;
      if (!normal && form !== 'any' && form !== f.kind) continue;
      const label = normalizeName(f.label);
      const named =
        q &&
        !digits &&
        (label.includes(q) ||
          (f.kind === 'winds' && normalizeName(f.nameEn).includes(q)) ||
          (!baseMatch &&
            ((label.replace('的样子', '') + p.name).includes(q) || (p.name + label).includes(q))));
      if (!named && !baseMatch) continue;
      if (
        normal &&
        !liked &&
        gen !== 10 &&
        !named &&
        q !== normalizeName(p.name) &&
        q !== normalizeName(p.nameEn)
      )
        continue;
      add(f);
    }
  }
  return rows.sort((a, b) => {
    if (sort === 2)
      return displayNames(a.p, a.variant).full.localeCompare(displayNames(b.p, b.variant).full, 'zh-CN');
    if (sort >= 3) return rank(b, sort) - rank(a, sort);
    // Keep the three first partners together before the two #0025 illustrations.
    if (gen === 10) return Number(!!a.variant) - Number(!!b.variant);
    if (a.number === undefined || b.number === undefined)
      return Number(a.number === undefined) - Number(b.number === undefined);
    return (a.number - b.number) * (sort === 1 ? -1 : 1);
  });
}

// Navigation follows the complete result list, including rows not rendered yet.
export function detailSequence(selected: Selection, rows: Row[], fallback: () => Row[]) {
  const key = rowKey(selected.p, selected.variant);
  const locate = (items: Row[]) => {
    const exact = items.findIndex((r) => r.key === key);
    return exact >= 0 ? exact : items.findIndex((r) => r.p.id === selected.p.id);
  };
  let index = locate(rows);
  if (index < 0) {
    // An evolution link may lead outside the current regional dex or filter.
    rows = fallback();
    index = locate(rows);
  }
  return {
    previous: index > 0 ? rows[index - 1] : undefined,
    next: index >= 0 ? rows[index + 1] : undefined,
    position: index + 1,
    total: rows.length,
  };
}
