import type { Request, Response } from 'express';
import type { Card, Language, Page, Printing } from '../src/types/card.js';
import catalog from '../src/data/catalog.json' with { type: 'json' };

import { traditionalDetail, traditionalList } from './traditionalCards.js';

const names = catalog.map((row) => String(row[1]));

const intl = { JA: 'ja', EN: 'en' };
const validKey = /^[a-zA-Z0-9_.-]{1,60}$/;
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
function validSet(code: string) {
  // Restrict to identifiable mainland sets. Never infer Japanese by exclusion.
  // Cryst's promo codes are different from those printed on the cards.
  return /^(?:C[A-Za-z0-9.]+C|151C|30thDC|30thC|30thP|SMP|SSP|SVP|MP|[A-Za-z0-9]+-SC|[A-Za-z0-9]+-CS)$/.test(
    code,
  );
}
async function request(url: string, body?: object) {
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
async function chinese(action: string, body: object) {
  const json = await request(mik + '/api/v3/card/card-' + action, body);
  if (json?.code !== 200 || !json.data) throw Error('卡库返回异常');
  return json.data;
}
export function csImage(set: string, number: string) {
  if (!set || !number || !validSet(set) || !validKey.test(number)) return undefined;
  return mik + '/static/img/' + set + '/' + number + '.png';
}
function csCard(c: any): Card {
  return {
    id: c.setCode + ':' + c.cardIndex,
    set: c.setCode,
    number: c.cardIndex,
    name: c.cardName || c.name,
    image: csImage(c.setCode, String(c.cardIndex)),
    rarity: c.rarity,
  };
}
function tcgCard(c: any): Card {
  return {
    id: c.id,
    name: c.name,
    number: c.localId,
    set: c.set?.id || c.id.slice(0, -c.localId.length - 1),
    image: c.image?.startsWith('https://assets.tcgdex.net/') ? c.image + '/high.webp' : undefined,
    rarity: c.rarity,
  };
}
export async function search(id: number, lang: Language, page: number): Promise<Page> {
  if (lang === 'CS') {
    const data = await chinese('basic-search', {
      searchText: names[id - 1],
      exact: false,
      unique: false,
      page,
      pageSize: 100,
    });
    if (!Array.isArray(data.list)) throw Error('列表缺失');
    const list: Card[] = data.list
      .filter(
        (c: any) =>
          c.cardType === 'Pokemon' &&
          validSet(c.setCode) &&
          validKey.test(c.cardIndex) &&
          c.cardName &&
          matchesName(c.cardName, names[id - 1]),
      )
      .map(csCard);
    return { list: [...new Map(list.map((c) => [c.id, c])).values()], more: Number(data.pageNum) > page };
  }
  if (lang === 'TC') return traditionalList(id);
  // Bare dexId performs partial matching (25 would return 125). eq: is essential.
  const data = await request('https://api.tcgdex.net/v2/' + intl[lang] + '/cards?dexId=eq:' + id);
  if (!Array.isArray(data)) throw Error('列表缺失');
  return {
    list: data
      .filter(
        (c) =>
          c?.name &&
          c.localId &&
          validKey.test(c.id) &&
          !/^A\d|^B\d|^P-A|^P-B/.test(c.id) &&
          !c.image?.includes('/tcgp/'),
      )
      .map(tcgCard)
      .reverse(),
    more: false,
  };
}
export async function detail(id: number, lang: Language, key: string): Promise<Printing> {
  if (lang === 'CS') {
    const [setCode, cardIndex] = key.split(':');
    if (!validSet(setCode) || !validKey.test(cardIndex) || key !== setCode + ':' + cardIndex)
      throw Error('无效卡号');
    const d = await chinese('detail', { setCode, cardIndex });
    if (
      d.cardType !== 'Pokemon' ||
      d.setCode !== setCode ||
      String(d.cardIndex) !== cardIndex ||
      !matchesName(d.name, names[id - 1])
    )
      throw Error('卡号不符');
    const a = d.pokemonAttr;
    const effect = (v: any) => (v ? element(v.energy) + ' ' + v.value : undefined);
    return {
      ...csCard(d),
      source: mik,
      hp: a?.hp,
      artist: d.artist,
      description: d.description?.trim(),
      released: d.releaseDate
        ? new Date(d.releaseDate).toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai' })
        : undefined,
      element: element(a?.energyType),
      stage: a?.stage,
      weakness: effect(a?.weakness),
      resistance: effect(a?.resistance),
      retreat: a?.retreatCost,
    };
  }
  if (lang === 'TC') return traditionalDetail(id, key);
  if (!validKey.test(key)) throw Error('无效卡号');
  const source = 'https://api.tcgdex.net/v2/' + intl[lang] + '/cards/' + encodeURIComponent(key);
  const d = await request(source);
  if (
    d?.id !== key ||
    d.category !== 'Pokemon' ||
    !d.dexId?.includes(id) ||
    !d.set?.id ||
    !d.localId ||
    d.set.id + '-' + d.localId !== key ||
    d.image?.includes('/tcgp/')
  )
    throw Error('卡牌不匹配');
  const description = [
    ...(d.abilities || []).map((a: any) => [a.name, a.effect].filter(Boolean).join('  ')),
    ...(d.attacks || []).map((a: any) =>
      [a.cost?.map((x: string) => '[' + x + ']').join(''), a.name, a.damage, a.effect]
        .filter((v) => v != null)
        .join('  '),
    ),
  ].join('\n\n');
  const effects = (e: any[]) => e?.map((a) => [a.type, a.value].join(' ')).join(' / ');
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
    const id = Number(req.query.id),
      lang = String(req.query.region) as Language,
      key = String(req.query.key || ''),
      page = Number(req.query.page || 1);
    if (
      req.method !== 'GET' ||
      !Number.isInteger(id) ||
      id < 1 ||
      id > names.length ||
      !['CS', 'TC', 'JA', 'EN'].includes(lang) ||
      !Number.isInteger(page) ||
      page < 1 ||
      page > 50 ||
      (single && !/^[a-zA-Z0-9.:-]{1,90}$/.test(key))
    ) {
      res.status(400).json({ error: '参数无效' });
      return;
    }
    try {
      const data = single ? await detail(id, lang, key) : await search(id, lang, page);
      const partial = single && lang === 'TC' && !('hp' in data);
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
