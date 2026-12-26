import { POKEMON_LIST, partners, preview, species, getTypeWeaknesses, TYPE_MAP, type Entry } from './pokemon';
import { normalizeName, displayNames, optionsFor, type Selection } from './dex';
import type { Pokemon } from '../types/pokemon';

type Subject = Selection & { term: string };
function subjects(p: Entry): Subject[] {
  const names = [p.name, p.nameEn].map(normalizeName);
  const rows: Subject[] = names.map((term) => ({ p, term }));
  for (const variant of optionsFor(p)) {
    const label = normalizeName(variant.label);
    const keys =
      variant.kind === 'winds'
        ? [label, normalizeName(variant.nameEn), variant.id]
        : variant.label.includes(p.name)
          ? [label]
          : [
              label + names[0],
              names[0] + label,
              label.replace('的样子', '') + names[0],
              names[0] + label.replace('的样子', ''),
            ];
    for (const term of new Set(keys)) rows.push({ p, variant, term });
  }
  return rows;
}
let dictionary: Subject[] | undefined;
function resolve(text: string, custom: Pokemon[]): Selection | undefined {
  const q = normalizeName(text.replace(/(?:的)?(?:种族值|属性|特性|弱点|资料|弱什么)[？?。！!]*$/u, ''));
  const number = q.match(/^(?:(?:请问|查询|查看|全国图鉴|编号|查一下))*#?(\d{1,4})[号?？!。]*$/u);
  if (number) {
    const entry = species.get(Number(number[1]));
    return entry && { p: entry };
  }
  if (!q) return;
  // Match the longest name first. "太阳伊布" must not be answered as "伊布",
  // and "超极巨化喷火龙" must not fall through to its ordinary form.
  dictionary ??= [...POKEMON_LIST, ...partners]
    .flatMap(subjects)
    .sort((a, b) => b.term.length - a.term.length);
  const found = dictionary.find((row) => q.includes(row.term));
  const original = custom
    .flatMap(subjects)
    .filter((row) => q.includes(row.term))
    .sort((a, b) => b.term.length - a.term.length)[0];
  return original && (!found || original.term.length > found.term.length) ? original : found;
}
export function localAnswer(text: string, custom: Pokemon[] = []): string {
  const row = resolve(text, custom);
  if (!row) return '请输入宝可梦名称、全国编号或形态名，例如「皮卡丘」「#0025」「阿罗拉六尾」。';
  const { p, variant } = row;
  const name = displayNames(p, variant).full;
  if (variant?.kind === 'winds')
    return (
      name + '是《宝可梦 风与波》中登场的皮卡丘。' + variant.description + '属性、特性和种族值尚未公布。'
    );
  if (preview(p))
    return (
      name +
      '（' +
      p.types.map((t) => TYPE_MAP[t]).join(' / ') +
      '），' +
      p.category +
      '。身高 ' +
      p.height +
      ' m，体重 ' +
      p.weight +
      ' kg，特性为' +
      p.ability +
      '。全国编号和种族值尚未公布。'
    );
  const types = variant?.types ?? p.types;
  const stats = variant?.stats ?? p.stats;
  const ability = variant && variant.kind !== 'dmax' ? variant.abilities[0]?.[0] : p.ability;
  const weak = Object.entries(getTypeWeaknesses(types))
    .filter(([, factor]) => factor > 1)
    .sort((a, b) => b[1] - a[1])
    .map(([type, factor]) => TYPE_MAP[type] + ' ×' + factor);
  const sum = stats.hp + stats.attack + stats.defense + stats.spAtk + stats.spDef + stats.speed;
  return [
    name +
      '（' +
      types.map((t) => TYPE_MAP[t]).join(' / ') +
      '），种族值合计 ' +
      sum +
      '。' +
      (ability ? '第一特性为' + ability + '。' : ''),
    'HP ' +
      stats.hp +
      '　攻击 ' +
      stats.attack +
      '　防御 ' +
      stats.defense +
      '　特攻 ' +
      stats.spAtk +
      '　特防 ' +
      stats.spDef +
      '　速度 ' +
      stats.speed,
    weak.length ? '按属性计算，弱点有' + weak.join('、') + '。' : '仅按属性计算，没有弱点。',
  ].join('\n');
}
