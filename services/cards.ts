import type { Request, Response } from 'express';
import { languages, type Card, type Language, type Page, type Printing } from '../src/types/card.js';
import catalog from '../src/data/catalog.json' with { type: 'json' };
import { corpusDetail, corpusList } from './cardCorpus.js';

const names = catalog.map((row) => String(row[1]));
const intl = { JA: 'ja', EN: 'en' };
const validKey = (value: unknown): value is string =>
  typeof value === 'string' && /^[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,59}$/.test(value);
const normalize = (s: string) => s.normalize('NFKC').replace(/\s/g, '');
const longestFirst = names.map((name) => [name, normalize(name)]).sort((a, b) => b[1].length - a[1].length);
const energy: Record<string, string> = {
  G: '草',
  R: '火',
  W: '水',
  L: '雷',
  P: '超',
  F: '斗',
  D: '恶',
  M: '钢',
  N: '龙',
  C: '无',
  Y: '妖',
};
const element = (token: string) => energy[token] || token;
export function matchesName(name: string, expected: string) {
  // Choose the longest species suffix: 伊布 must not match 太阳伊布 or 月亮伊布.
  return normalize(name)
    .split(/[&＆＋+]/)
    .some((part) => {
      const subject = part
        .replace(/(?:VMAX|VSTAR|V-UNION|GX|[XYZ]?EX|V|BREAK|LEGEND|LV\.X|G|[◇☆★δ])$/i, '')
        .replace(/(?:拂晓之翼|黄昏之鬃|(?:太阳|雨水|雪云)的样子|(?:碧草|火灶|水井|础石)面具|赫月)$/, '');
      return longestFirst.find(([, n]) => subject.endsWith(n))?.[0] === expected;
    });
}
function validSet(code: unknown): code is string {
  // Restrict to identifiable mainland sets. Cryst's promo codes differ from the printed codes.
  return (
    typeof code === 'string' &&
    code.length <= 30 &&
    /^(?:C[A-Za-z0-9.]+C|151C|30thDC|30thC|30thP|SMP|SSP|SVP|MP|[A-Za-z0-9]+-SC|[A-Za-z0-9]+-CS)$/.test(code)
  );
}
async function request<T>(url: string, body?: object): Promise<T> {
  const r = await fetch(url, {
    signal: AbortSignal.timeout(10500),
    ...(body
      ? {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        }
      : {}),
  });
  if (!r.ok) throw Error('上游卡库未响应');
  return r.json();
}
const mik = 'https://tcg.mik.moe';
type Effect = { energy: string; value: string };
type CrystCard = {
  setCode: string;
  cardIndex: string;
  cardType: string;
  rarity?: string;
};
type CrystDetail = CrystCard & {
  name: string;
  artist?: string;
  description?: string;
  releaseDate?: string;
  pokemonAttr?: {
    hp?: number;
    energyType?: string;
    stage?: string;
    weakness?: Effect;
    resistance?: Effect;
    retreatCost?: number;
  };
};
type CrystPage = { list: (CrystCard & { cardName: string })[]; pageNum?: number | string };
async function chinese<T>(action: string, body: object) {
  const json = await request<{ code: number; data: T }>(mik + '/api/v3/card/card-' + action, body);
  if (json?.code !== 200 || !json.data) throw Error('卡库返回异常');
  return json.data;
}
export function csImage(set: string, number: string) {
  if (!validSet(set) || !validKey(number)) return undefined;
  return mik + '/static/img/' + set + '/' + number + '.png';
}
function csCard(c: CrystCard, name: string): Card {
  return {
    id: c.setCode + ':' + c.cardIndex,
    set: c.setCode,
    number: c.cardIndex,
    name,
    image: csImage(c.setCode, c.cardIndex),
    rarity: c.rarity,
  };
}
type DexCard = {
  id: string;
  name: string;
  localId: string;
  image?: string;
  rarity?: string;
  set?: { id: string; name?: string };
};
type DexMove = { name: string; effect?: string; cost?: string[]; damage?: number | string };
type DexEffect = { type: string; value: string };
type DexDetail = DexCard & {
  category: string;
  dexId: number[];
  abilities?: DexMove[];
  attacks?: DexMove[];
  hp?: number;
  illustrator?: string;
  stage?: string;
  types?: string[];
  weaknesses?: DexEffect[];
  resistances?: DexEffect[];
  retreat?: number;
};
function physical(c: DexCard) {
  return (
    typeof c?.name === 'string' &&
    !!c.name &&
    validKey(c.localId) &&
    validKey(c.id) &&
    c.id.endsWith('-' + c.localId) &&
    !/^(?:[AB]\d|P-[AB])/.test(c.id) &&
    !c.image?.includes('/tcgp/')
  );
}
function tcgCard(c: DexCard): Card {
  return {
    id: c.id,
    name: c.name,
    number: c.localId,
    set: c.set?.id || c.id.slice(0, -c.localId.length - 1),
    image: c.image?.startsWith('https://assets.tcgdex.net/') ? c.image + '/high.webp' : undefined,
    rarity: c.rarity,
  };
}
async function mainland(id: number, page: number): Promise<Page> {
  const data = await chinese<CrystPage>('basic-search', {
    searchText: names[id - 1],
    exact: false,
    unique: false,
    page,
    pageSize: 100,
  });
  if (!Array.isArray(data.list)) throw Error('列表缺失');
  const total =
    typeof data.pageNum === 'string' && /^\d+$/.test(data.pageNum) ? Number(data.pageNum) : data.pageNum;
  if (
    typeof total !== 'number' ||
    !Number.isSafeInteger(total) ||
    total < 0 ||
    (total === 0 && data.list.length)
  )
    throw Error('缺少有效页数');
  const list = data.list
    .filter(
      (c) =>
        c?.cardType === 'Pokemon' &&
        validSet(c.setCode) &&
        validKey(c.cardIndex) &&
        typeof c.cardName === 'string' &&
        matchesName(c.cardName, names[id - 1]),
    )
    .map((c) => csCard(c, c.cardName));
  return { list: [...new Map(list.map((c) => [c.id, c])).values()], more: total > page };
}
export async function search(id: number, lang: Language, page: number): Promise<Page> {
  if (lang === 'CS') {
    // Never append a different catalog to a partially loaded list, even on retry.
    if (page > 1) return mainland(id, page);
    try {
      return await mainland(id, 1);
    } catch {
      return { ...(await corpusList(id, lang)), fallback: 'CardCorpus' };
    }
  }
  if (lang === 'TC') return corpusList(id, lang);
  try {
    return await corpusList(id, lang);
  } catch {
    // Bare dexId performs partial matching (25 would return 125). eq: is essential.
    const data = await request<DexCard[]>(
      'https://api.tcgdex.net/v2/' + intl[lang] + '/cards?dexId=eq:' + id,
    );
    if (!Array.isArray(data)) throw Error('列表缺失');
    return { list: data.filter(physical).map(tcgCard).reverse(), more: false, fallback: 'TCGdex' };
  }
}
export async function detail(id: number, lang: Language, key: string): Promise<Printing> {
  if (lang === 'TC' || key.startsWith('cc:')) return corpusDetail(id, lang, key);
  if (lang === 'CS') {
    const [setCode, cardIndex] = key.split(':');
    if (!validSet(setCode) || !validKey(cardIndex) || key !== setCode + ':' + cardIndex)
      throw Error('无效卡号');
    const d = await chinese<CrystDetail>('detail', { setCode, cardIndex });
    if (
      d.cardType !== 'Pokemon' ||
      d.setCode !== setCode ||
      d.cardIndex !== cardIndex ||
      typeof d.name !== 'string' ||
      !matchesName(d.name, names[id - 1])
    )
      throw Error('卡号不符');
    const a = d.pokemonAttr;
    const effect = (v?: Effect) => (v ? element(v.energy) + ' ' + v.value : undefined);
    return {
      ...csCard(d, d.name),
      source: mik,
      hp: a?.hp,
      artist: d.artist,
      description: d.description?.trim(),
      released: d.releaseDate
        ? new Date(d.releaseDate).toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai' })
        : undefined,
      element: a?.energyType && element(a.energyType),
      stage: a?.stage,
      weakness: effect(a?.weakness),
      resistance: effect(a?.resistance),
      retreat: a?.retreatCost,
    };
  }
  if (!validKey(key)) throw Error('无效卡号');
  const source = 'https://api.tcgdex.net/v2/' + intl[lang] + '/cards/' + encodeURIComponent(key);
  const d = await request<DexDetail>(source);
  if (
    !physical(d) ||
    d.id !== key ||
    d.category !== 'Pokemon' ||
    !Array.isArray(d.dexId) ||
    !d.dexId.includes(id) ||
    !d.set?.id ||
    d.set.id + '-' + d.localId !== key
  )
    throw Error('卡牌不匹配');
  const description = [
    ...(d.abilities || []).map((a) => [a.name, a.effect].filter(Boolean).join('  ')),
    ...(d.attacks || []).map((a) =>
      [a.cost?.map((x) => '[' + x + ']').join(''), a.name, a.damage, a.effect]
        .filter((v) => v != null)
        .join('  '),
    ),
  ].join('\n\n');
  const effects = (e?: DexEffect[]) => e?.map((a) => [a.type, a.value].join(' ')).join(' / ');
  return {
    ...tcgCard(d),
    source,
    setName: d.set.name,
    hp: d.hp,
    artist: d.illustrator,
    stage: d.stage,
    element: d.types?.join(' / '),
    description,
    weakness: effects(d.weaknesses),
    resistance: effects(d.resistances),
    retreat: d.retreat,
  };
}
export function cardRoute(single: boolean) {
  return async (req: Request, res: Response) => {
    const { id: raw, region, key = '', page: pageRaw = '1' } = req.query;
    const id = Number(raw),
      page = Number(pageRaw);
    if (req.method !== 'GET') {
      res.setHeader('Allow', 'GET');
      res.status(405).json({ error: '仅支持 GET 请求' });
      return;
    }
    if (
      typeof raw !== 'string' ||
      !/^\d{1,4}$/.test(raw) ||
      id < 1 ||
      id > names.length ||
      typeof region !== 'string' ||
      !Object.hasOwn(languages, region) ||
      typeof pageRaw !== 'string' ||
      !/^\d{1,2}$/.test(pageRaw) ||
      page < 1 ||
      page > 50 ||
      typeof key !== 'string' ||
      (single && !/^[a-zA-Z0-9.:_-]{1,210}$/.test(key))
    ) {
      res.status(400).json({ error: '参数无效' });
      return;
    }
    try {
      const lang = region as Language;
      const data = single ? await detail(id, lang, key) : await search(id, lang, page);
      const partial = 'textUnavailable' in data || 'fallback' in data;
      res.setHeader(
        'Cache-Control',
        partial ? 'no-store' : 'public, max-age=900, s-maxage=21600, stale-while-revalidate=86400',
      );
      res.json(data);
    } catch {
      res.status(502).json({
        error: single ? '此卡详情暂时无法核验，请换一张或重试。' : '卡库暂时无法连接，请稍后重试。',
      });
    }
  };
}
