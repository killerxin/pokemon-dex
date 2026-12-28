import { strict as assert } from 'node:assert';
import { readFileSync, readdirSync } from 'node:fs';
import sharp from 'sharp';
import { detail, matchesName, search, csImage } from '../services/cards';
import { POKEMON_LIST, partners, TYPE_MAP, total, getTypeWeaknesses } from '../src/data/pokemon';
import { formsOf, editions, dexNumber, filterDex, specialPikachu } from '../src/data/dex';
import { familyOf } from '../src/data/evolutionPaths';
import { profileOf } from '../src/data/profileLookup';
import rawMoves from '../src/data/skills.json';
import type { Learnsets, MoveCatalog } from '../src/types/records';
import { APP_VERSION, CHANGELOG } from '../src/data/version';
import { restoreCustom, restoreTeam, updateTeam, memberView } from '../src/utils/collections';
import { analyzeTeam } from '../src/data/team';
import { localAnswer } from '../src/data/localAnswer';
import { battleForms } from '../src/data/dex';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
const log = readFileSync('CHANGELOG.md', 'utf8');
for (const version of [pkg.version, lock.version, lock.packages[''].version, CHANGELOG[0].version])
  assert.equal(version, APP_VERSION);
assert.equal(
  log.split('\n').find((line) => line.startsWith('## ')),
  '## v' + APP_VERSION + ' (' + CHANGELOG[0].date + ')',
);
assert.ok(
  readFileSync('README.md', 'utf8')
    .split('\n')[0]
    .endsWith(' ' + APP_VERSION),
);
assert.equal(CHANGELOG.length, new Set(CHANGELOG.map((entry) => entry.version)).size);
const fan = { ...POKEMON_LIST[0], isCustom: true, id: -1234, name: '测试伙伴' };
const invalid = { ...fan, id: -1235, types: ['未知'] };
assert.deepEqual(restoreCustom([invalid, fan, fan]), [fan]);
assert.deepEqual(restoreTeam([invalid, fan, fan, POKEMON_LIST[24], POKEMON_LIST[24]]), [
  fan,
  POKEMON_LIST[24],
]);
assert.equal(restoreTeam(POKEMON_LIST.slice(0, 10)).length, 6);
const charizard = POKEMON_LIST[5],
  vulpix = POKEMON_LIST[36];
const megaX = battleForms(charizard).find((f) => f.id === 10034)!;
const alola = battleForms(vulpix).find((f) => f.id === 10103)!;
const firstTeam = updateTeam([], charizard, megaX);
const formTeam = updateTeam(firstTeam, vulpix, alola);
assert.deepEqual(memberView(restoreTeam([{ ...formTeam[1], types: ['Fire'] }])[0]).types, ['Ice']);
assert.deepEqual(restoreTeam([{ ...charizard, formId: alola.id }]), [charizard]);
assert.deepEqual(restoreTeam([{ ...POKEMON_LIST[24], formId: 'windychu' }]), [POKEMON_LIST[24]]);
assert.deepEqual(updateTeam(formTeam, vulpix, alola), firstTeam);
const full = updateTeam(POKEMON_LIST.slice(0, 6), charizard, megaX);
assert.equal(full.length, 6);
assert.equal(full[5].formId, 10034);
assert.deepEqual(updateTeam(full, vulpix, alola), full);
const analysis = analyzeTeam(formTeam);
assert.equal(analysis.defense.length, 18);
assert.deepEqual(analysis.defense.find((row) => row.type === 'Rock')?.values, [2, 2]);
assert.deepEqual(
  analysis.shared.map((r) => r.type),
  ['Rock'],
);
assert.deepEqual(
  analysis.averages.map((item) => item.value),
  [58, 86, 76, 90, 75, 83],
);
const basic = analyzeTeam(updateTeam(formTeam, charizard));
assert.deepEqual(basic.defense.find((row) => row.type === 'Rock')?.values, [4, 2]);
assert.deepEqual(basic.defense.find((row) => row.type === 'Ground')?.values, [0, 1]);
for (const p of POKEMON_LIST)
  for (const f of battleForms(p)) {
    const roundTrip = restoreTeam(updateTeam([], p, f));
    assert.equal(memberView(roundTrip[0]).variant?.id, f.id);
  }
console.log('OK version', APP_VERSION, 'and legacy team validation');
for (const [q, expected] of [
  ['#0025的弱点', /皮卡丘.+种族值合计 320/],
  ['＃００２５', /地面 ×2/],
  ['太阳伊布', /^太阳伊布/],
  ['超级喷火龙X', /火 \/ 龙.+种族值合计 634/],
  ['超极巨化喷火龙', /喷火龙（超极巨化）/],
  ['阿罗拉六尾', /冰.+雪隐/],
  ['Nidoran-F', /^尼多兰/],
  ['查询测试伙伴的特性', /^测试伙伴/],
] as const)
  assert.match(localAnswer(q, [fan]), expected, q);
for (const item of [...partners, ...specialPikachu]) {
  const reply = localAnswer(item.nameEn);
  assert.match(reply, /尚未公布/);
  assert.doesNotMatch(reply, /合计|静电|地面 ×2/);
}
console.log('OK team form round trips, defenses and local lab answers');
const skills: MoveCatalog = rawMoves;

const seen = new Set<number>();
for (const file of readdirSync('public/data')) {
  if (!file.startsWith('moves-')) continue;
  const shard: Record<string, Learnsets> = JSON.parse(readFileSync('public/data/' + file, 'utf8'));
  for (const [id, games] of Object.entries(shard)) {
    assert.equal(file, 'moves-' + Math.floor(Number(id) / 25) + '.json');
    for (const [game, moves] of Object.entries(games)) {
      assert.ok(skills.games[game]);
      for (const [move] of moves) assert.ok(skills.skills[move]);
    }
    seen.add(Number(id));
  }
}
assert.equal(POKEMON_LIST.length, 1025);
assert.equal(total(POKEMON_LIST[24]), 320);
assert.equal(POKEMON_LIST[904].generation, 8);
assert.equal(POKEMON_LIST[905].generation, 9);
assert.equal(getTypeWeaknesses(['Fire', 'Flying']).Rock, 4);
assert.equal(getTypeWeaknesses(['Electric']).Ground, 2);
const imgs: string[] = [];
for (const [i, p] of POKEMON_LIST.entries()) {
  const { id } = p;
  assert.equal(id, i + 1);
  assert.ok(p.name && p.nameEn && total(p) > 0 && seen.has(id) && profileOf(id)?.[1]);
  assert.ok(p.types.length > 0 && p.types.every((t) => TYPE_MAP[t]));
  for (const folder of ['art', 'pixel', 'shiny', 'pixel-shiny'])
    imgs.push(folder + '/' + id + (folder.startsWith('pixel') ? '.png' : '.webp'));
  const sound = readFileSync('public/cries/' + id + '.mp3');
  assert.ok(sound.length > 100 && (sound[0] === 255 || sound.toString('ascii', 0, 3) === 'ID3'));
  const forms = formsOf(p);
  assert.equal(forms.length, new Set(forms.map((f) => f.label)).size);
  for (const f of forms) {
    if (f.kind === 'winds') {
      assert.equal(id, 25);
      for (const field of ['height', 'weight', 'stats', 'abilities', 'ability', 'moves'])
        assert.ok(!(field in f));
      assert.deepEqual(f.types, []);
      imgs.push('forms/' + f.id + '.png');
    } else {
      assert.ok(f.types.length && f.types.every((t) => TYPE_MAP[t]));
      assert.ok(p.generation && f.generation >= p.generation && f.generation < 10);
      imgs.push('forms/' + f.id + '.webp');
    }
  }
}
for (const p of partners) {
  assert.ok(!('stats' in p) && typeof p.id === 'string');
  imgs.push('art/' + p.id + '.webp');
}
assert.deepEqual(
  partners.map((p) => [p.name, p.height, p.weight, p.ability]),
  [
    ['叶眉鸟', 0.3, 3.5, '茂盛'],
    ['博姆耿', 0.4, 6.7, '猛火'],
    ['妙澪儿', 0.3, 4.3, '激流'],
  ],
);
const find = (options: Partial<Parameters<typeof filterDex>[0]> = {}) =>
  filterDex({
    dex: 1,
    gen: 0,
    sort: 0,
    types: [],
    query: '',
    form: 'all',
    liked: false,
    favorites: [],
    custom: [],
    ...options,
  });
assert.equal(find().length, 1028);
const variants = find({ form: 'any' });
assert.equal(variants.length, 328);
assert.equal(new Set(variants.map((v) => v.key)).size, 328);
assert.equal(find({ query: '#0025' }).length, 1);
for (const [query, id] of [
  ['Nidoran-F', 29],
  ['Nidoran M', 32],
  ["Farfetch'd", 83],
  ['Mr-Mime', 122],
  ['Porygon Z', 474],
  ['属性空', 772],
  ['卡璞·鸣鸣', 785],
  ['＃００２５', 25],
] as const)
  assert.equal(find({ query })[0]?.p.id, id, query);
assert.deepEqual(
  find({ gen: 10 }).map((v) => v.variant?.label ?? v.p.name),
  ['叶眉鸟', '博姆耿', '妙澪儿', '风风皮卡弟', '波波皮卡妹'],
);
assert.equal(find({ gen: 10, types: ['Electric'] }).length, 0);
assert.equal(find({ query: '皮卡丘', form: 'regional' }).length, 0);
for (const f of specialPikachu) {
  for (const query of [f.nameEn, f.label, f.id]) {
    assert.deepEqual(
      find({ query }).map((v) => v.variant?.id),
      [f.id],
    );
  }
  assert.deepEqual(
    find({ liked: true, favorites: ['form:' + f.id] }).map((v) => v.variant?.id),
    [f.id],
  );
}
assert.deepEqual(
  find({ form: 'mega', query: '喷火龙', types: ['Dragon'] }).map((v) => v.variant?.id),
  [10034],
);
assert.equal(find({ query: '超级喷火龙Y' })[0].variant?.id, 10035);
assert.equal(find({ query: '阿罗拉六尾' })[0].variant?.id, 10103);
assert.equal(find({ dex: 30, query: '#001' })[0].p.name, '木木枭');
assert.equal(find({ dex: 31, query: '#001' })[0].p.name, '新叶喵');
assert.equal(find({ dex: 8, query: '#000' })[0].p.name, '比克提尼');
assert.equal(find({ dex: 16, query: '阿罗拉六尾' })[0].variant?.id, 10103);
assert.equal(find({ dex: 16, query: '六尾' })[0].variant?.id, 10103);
assert.equal(find({ dex: 16, gen: 7, query: '六尾' })[0].variant?.id, 10103);
assert.equal(find({ dex: 31, query: '皮卡丘' }).length, 1);
assert.equal(find({ dex: 2 }).length, 151);
assert.equal(find({ dex: 31 }).length, 400);
for (const [dex] of editions) {
  const list = find({ dex });
  assert.ok(list.length > 100);
  list.forEach(({ p, number }, i) => {
    assert.equal(number, i + ([8, 9].includes(dex) ? 0 : 1));
    assert.equal(dexNumber(dex, p.id), '#' + String(number).padStart(3, '0'));
  });
}
console.log(
  'OK',
  editions.length,
  'regional Pokédexes, forms, local numbering, filters and announced Pikachu',
);
const paths = new Set<string>(),
  regionalPaths = new Set<string>();
for (const entry of POKEMON_LIST) {
  const family = familyOf(entry.id);
  assert.ok(family.members.some((m) => m.id === entry.id));
  for (const { from, to, conditions, region } of family.paths) {
    assert.ok(conditions.length && conditions.every((text) => text && !text.includes('undefined')));
    const key = [from.p.id, from.form?.id ?? 0, to.p.id, to.form?.id ?? 0].join('/');
    paths.add(key);
    if (region) regionalPaths.add(key);
  }
}
assert.ok(regionalPaths.has('52/10161/863/0'));
assert.ok(!paths.has('52/0/863/0'));
assert.ok(regionalPaths.has('37/10103/38/10104'));
assert.ok(regionalPaths.has('25/0/26/10100'));
assert.equal(paths.size, 527);
assert.equal(regionalPaths.size, 38);
assert.equal(find({ form: 'dmax' }).length, 661);
assert.equal(find({ form: 'gmax' }).length, 34);
assert.equal(find({ form: 'regional' }).length, 59);
assert.equal(find({ form: 'mega' }).length, 97);
for (const id of [888, 889, 890, 906]) assert.equal(find({ form: 'dmax', query: '#' + id }).length, 0);
console.log(
  'OK',
  paths.size,
  'evolution paths including',
  regionalPaths.size,
  'regional branches, Dynamax and Gigantamax',
);
const files = imgs.length;
async function decode() {
  while (imgs.length) {
    const file = imgs.pop();
    const data = await sharp('public/' + file)
      .raw()
      .toBuffer();
    assert.ok(data.length > 100, file);
  }
}
await Promise.all(Array.from({ length: 5 }, decode));
console.log('OK', files, 'images, 1025 cries, moves, generations, 328 forms');
assert.equal(matchesName('太阳伊布ex', '伊布'), false);
assert.equal(matchesName('月亮伊布VMAX', '伊布'), false);
assert.equal(matchesName('火伊布V', '伊布'), false);
assert.equal(matchesName('伊布＆卡比兽GX', '伊布'), true);
assert.equal(matchesName('光辉喷火龙', '喷火龙'), true);
assert.equal(matchesName('皮卡丘ex', '皮卡丘'), true);
for (const [name, species] of [
  ['厄诡椪 碧草面具ex', '厄诡椪'],
  ['月月熊 赫月ex', '月月熊'],
  ['奈克洛兹玛 黄昏之鬃GX', '奈克洛兹玛'],
  ['飘浮泡泡 雪云的样子', '飘浮泡泡'],
  ['超级喷火龙Xex', '喷火龙'],
  ['达克莱伊&克雷色利亚LEGEND', '克雷色利亚'],
])
  assert.ok(matchesName(name, species), name);
const restored = ['151C', '30thDC', '30thP', 'SMP', 'SSP', 'SVP', 'MP'];
for (const set of restored) assert.ok(csImage(set, '011'));
assert.equal(csImage('SV4a', '025'), undefined);
assert.equal(csImage('151C', '../001'), undefined);
const real = globalThis.fetch;
const print = { setCode: 'CSV9C', cardIndex: '054', cardName: '皮卡丘ex', cardType: 'Pokemon' };
try {
  globalThis.fetch = async () =>
    Response.json({
      code: 200,
      data: {
        pageNum: 1,
        list: [
          print,
          print,
          ...restored.map((setCode) => ({ ...print, setCode })),
          { ...print, setCode: 'SV4a' },
          { ...print, cardIndex: '012', cardName: '皮卡丘的礼物', cardType: 'Trainer' },
        ],
      },
    });
  const page = await search(25, 'CS', 1);
  assert.deepEqual(
    page.list.map((c) => c.id),
    ['CSV9C:054', ...restored.map((set) => set + ':054')],
  );
  globalThis.fetch = async () => Response.json({ code: 200, data: { ...print, name: print.cardName } });
  await assert.rejects(detail(25, 'CS', 'CSV9C:055'));
  await assert.rejects(detail(1, 'CS', 'CSV9C:054'));
  globalThis.fetch = async () =>
    Response.json({ category: 'Pokemon', id: 'base1-58', localId: '58', set: { id: 'base1' }, dexId: [125] });
  await assert.rejects(detail(25, 'EN', 'base1-58'));
  globalThis.fetch = async (u) => {
    if (String(u).includes('cardcorpus.com/')) return new Response('temporary', { status: 503 });
    assert.match(String(u), /dexId=eq:25$/);
    return Response.json([
      { id: 'sm1-001', name: 'ピカチュウ', localId: '001' },
      { id: 'A1-001', name: 'ピカチュウ', localId: '001' },
      { id: 'sm1-002', name: 'ピカチュウ', localId: '003' },
    ]);
  };
  const backup = await search(25, 'JA', 1);
  assert.equal(backup.fallback, 'TCGdex');
  assert.deepEqual(
    backup.list.map((c) => c.id),
    ['sm1-001'],
  );
  const set = { id: 'zh-hant/mega-evolution-promos', name: '特典卡', code: 'M-P', language: 'zh-Hant' };
  const tw = {
    id: '201',
    number: { short: '201' },
    cardType: 'pokemon',
    language: 'zh-Hant',
    set: set.id,
    name: '皮卡丘ex',
    species: [{ id: 25 }],
    picture: { front: { image: 'a'.repeat(32) } },
  };
  globalThis.fetch = async (u) => {
    const url = String(u);
    if (url.endsWith('/sets/zh-hant.json')) return Response.json({ catalog: 'zh-hant', sets: [set] });
    if (url.endsWith('/pokemon-cards/zh-hant/25.json'))
      return Response.json({
        catalog: 'zh-hant',
        dex: 25,
        cards: [
          tw,
          tw,
          { ...tw, id: '098', species: [{ id: 380 }], name: '拉帝亞斯' },
          { ...tw, id: '202', language: 'zh-Hans' },
          { ...tw, id: '203', cardType: 'trainer' },
          { ...tw, id: '204', set: 'zh-hant/other' },
          { ...tw, id: '205', number: { short: '205' }, name: '皮卡丘', picture: null },
        ],
      });
    if (url.endsWith('/text/' + set.id + '.json'))
      return Response.json({
        set: { id: set.id },
        cards: [
          { ...tw, text: { kind: 'pokemon', hp: 190, attacks: [{ name: '打雷', damage: '200' }] } },
          { ...tw, id: '205', number: { short: '205' }, name: '拉帝亞斯', text: { kind: 'pokemon', hp: 90 } },
        ],
      });
    throw Error('unexpected: ' + url);
  };
  const result = await search(25, 'TC', 1);
  assert.deepEqual(
    result.list.map((c) => c.id),
    ['M-P:205', 'M-P:201'],
  );
  assert.ok(result.list[1].image?.endsWith('.avif'));
  assert.equal(result.list[0].image, undefined);
  const actual = await detail(25, 'TC', 'M-P:201');
  assert.equal(actual.hp, 190);
  assert.match(actual.description ?? '', /打雷/);
  assert.equal((await detail(25, 'TC', 'M-P:205')).hp, undefined);
  await assert.rejects(detail(25, 'TC', 'M-P:098'));
  // Distinct sets with the same code & printed number, plus an unnumbered promo.
  // Fail the first text request to verify the list remains usable and retries hit the network.
  let textAttempts = 0;
  const sets = ['red', 'blue', 'special'].map((name, i) => ({
    id: 'japanese/' + name,
    name,
    language: 'ja',
    code: i === 2 ? undefined : 'SM1+',
  }));
  const cards = sets.map((s, i) => ({
    ...tw,
    set: s.id,
    language: 'ja',
    name: 'ピカチュウex',
    id: i === 2 ? 'early_1997' : '201',
    number: i === 2 ? undefined : { short: '201', printed: '201/190' },
  }));
  globalThis.fetch = async (u) => {
    const url = String(u);
    if (url.endsWith('/sets/japanese.json')) return Response.json({ catalog: 'japanese', sets });
    if (url.endsWith('/pokemon-cards/japanese/25.json'))
      return Response.json({
        catalog: 'japanese',
        dex: 25,
        cards: [
          ...cards,
          ...cards.map((c) => ({ ...c, id: '300', language: 'en' })),
          { ...cards[0], id: '112', species: [{ id: 125 }] },
        ],
      });
    if (url.endsWith('/text/japanese/special.json')) {
      if (textAttempts++ === 0) return new Response('temporary', { status: 503 });
      return Response.json({ set: sets[2], cards: [{ ...cards[2], text: { kind: 'pokemon', hp: 60 } }] });
    }
    throw Error('unexpected: ' + url);
  };
  const ja = await search(25, 'JA', 1);
  assert.equal(ja.fallback, undefined);
  assert.deepEqual(
    ja.list.map((c) => c.id),
    ['cc:special:early_1997', 'cc:blue:201', 'cc:red:201'],
  );
  assert.equal(ja.list[0].number, '');
  assert.equal(ja.list[1].printedNumber, '201/190');
  const unavailable = await detail(25, 'JA', ja.list[0].id);
  assert.equal(unavailable.textUnavailable, true);
  assert.equal(unavailable.image, ja.list[0].image);
  assert.equal((await detail(25, 'JA', ja.list[0].id)).hp, 60);
  await assert.rejects(detail(25, 'JA', 'cc:red:112'));
  // A malformed total must never turn an interrupted traversal into a complete snapshot.
  for (const pageNum of [undefined, null, '', -1, 2.5, 'x', [3]]) {
    globalThis.fetch = async () => Response.json({ code: 200, data: { list: [], pageNum } });
    await assert.rejects(search(25, 'CS', 2), /页数/);
  }
  globalThis.fetch = async () => Response.json({ code: 200, data: { list: [], pageNum: '3' } });
  assert.equal((await search(25, 'CS', 2)).more, true);
  globalThis.fetch = async () => Response.json({ code: 200, data: { list: [], pageNum: 0 } });
  assert.deepEqual(await search(25, 'CS', 1), { list: [], more: false });
  let csIndexCalls = 0;
  globalThis.fetch = async (u) => {
    const url = String(u);
    if (url.includes('tcg.mik.moe/')) return new Response('temporary', { status: 503 });
    const cs = url.includes('zh-hans');
    const catalog = cs ? 'zh-hans' : 'english',
      language = cs ? 'zh-Hans' : 'en';
    const s = { id: catalog + '/promo', name: cs ? '特典' : 'Promo', language };
    if (url.endsWith('/sets/' + catalog + '.json')) return Response.json({ catalog, sets: [s] });
    if (url.endsWith('/pokemon-cards/' + catalog + '/25.json')) {
      if (cs) csIndexCalls++;
      return Response.json({
        catalog,
        dex: 25,
        cards: [{ ...tw, name: cs ? '皮卡丘ex' : 'Pikachu ex', language, set: s.id }],
      });
    }
    throw Error('unexpected: ' + url);
  };
  await assert.rejects(search(25, 'CS', 2));
  assert.equal(csIndexCalls, 0);
  const csFallback = await search(25, 'CS', 1);
  assert.equal(csFallback.fallback, 'CardCorpus');
  assert.equal(csFallback.list[0].id, 'cc:promo:201');
  const en = await search(25, 'EN', 1);
  assert.equal(en.fallback, undefined);
  assert.equal(en.list[0].name, 'Pikachu ex');
  globalThis.fetch = async () => new Response('temporary', { status: 503 });
  await assert.rejects(search(1, 'EN', 1));
  await assert.rejects(search(1, 'TC', 1));
} finally {
  globalThis.fetch = real;
}
console.log('OK exact species, set, region, number, duplicates and upstream errors');
