/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Pokemon, PokemonStats } from '../types/pokemon';
import catalog from './catalog.json';

// Types mapping with Chinese translation
export const TYPE_MAP: { [key: string]: string } = {
  Normal: '一般',
  Fire: '火',
  Water: '水',
  Grass: '草',
  Electric: '电',
  Ice: '冰',
  Fighting: '格斗',
  Poison: '毒',
  Ground: '地面',
  Flying: '飞行',
  Psychic: '超能力',
  Bug: '虫',
  Rock: '岩石',
  Ghost: '幽灵',
  Dragon: '龙',
  Steel: '钢',
  Fairy: '妖精',
  Dark: '恶',
};

// Type specific Tailwind classes for styling (badges, backgrounds)
export const TYPE_STYLES: { [key: string]: { bg: string; text: string; border: string; glow: string } } = {
  Normal: {
    bg: 'bg-neutral-100',
    text: 'text-neutral-700',
    border: 'border-neutral-300',
    glow: 'shadow-neutral-200',
  },
  Fire: { bg: 'bg-red-500', text: 'text-white', border: 'border-red-600', glow: 'shadow-red-500/30' },
  Water: { bg: 'bg-blue-500', text: 'text-white', border: 'border-blue-600', glow: 'shadow-blue-500/30' },
  Grass: { bg: 'bg-green-500', text: 'text-white', border: 'border-green-600', glow: 'shadow-green-500/30' },
  Electric: {
    bg: 'bg-yellow-400',
    text: 'text-yellow-950',
    border: 'border-yellow-500',
    glow: 'shadow-yellow-400/30',
  },
  Ice: { bg: 'bg-cyan-200', text: 'text-cyan-800', border: 'border-cyan-300', glow: 'shadow-cyan-200/30' },
  Fighting: {
    bg: 'bg-orange-700',
    text: 'text-white',
    border: 'border-orange-800',
    glow: 'shadow-orange-700/30',
  },
  Poison: {
    bg: 'bg-purple-500',
    text: 'text-white',
    border: 'border-purple-600',
    glow: 'shadow-purple-500/30',
  },
  Ground: { bg: 'bg-amber-600', text: 'text-white', border: 'border-amber-700', glow: 'shadow-amber-600/30' },
  Flying: {
    bg: 'bg-indigo-300',
    text: 'text-indigo-900',
    border: 'border-indigo-400',
    glow: 'shadow-indigo-300/30',
  },
  Psychic: { bg: 'bg-pink-500', text: 'text-white', border: 'border-pink-600', glow: 'shadow-pink-500/30' },
  Bug: { bg: 'bg-lime-500', text: 'text-white', border: 'border-lime-600', glow: 'shadow-lime-500/30' },
  Rock: { bg: 'bg-stone-500', text: 'text-white', border: 'border-stone-600', glow: 'shadow-stone-500/30' },
  Ghost: { bg: 'bg-violet-700', text: 'text-white', border: 'border-violet-800', glow: 'shadow-violet-700/30' },
  Dragon: {
    bg: 'bg-indigo-700',
    text: 'text-white',
    border: 'border-indigo-800',
    glow: 'shadow-indigo-700/30',
  },
  Steel: { bg: 'bg-slate-400', text: 'text-white', border: 'border-slate-500', glow: 'shadow-slate-400/30' },
  Fairy: { bg: 'bg-rose-300', text: 'text-rose-900', border: 'border-rose-400', glow: 'shadow-rose-300/30' },
  Dark: { bg: 'bg-stone-800', text: 'text-white', border: 'border-stone-900', glow: 'shadow-stone-800/30' },
};

// Type Effectiveness Matrix (Generation 1 based, normalized standard)
// Matrix: [Attacking Type] -> multipliers for defending types
export const TYPE_CHART: { [attacker: string]: { [defender: string]: number } } = {
  Normal: { Rock: 0.5, Ghost: 0, Steel: 0.5 },
  Fire: { Fire: 0.5, Water: 0.5, Grass: 2, Ice: 2, Bug: 2, Rock: 0.5, Dragon: 0.5, Steel: 2 },
  Water: { Fire: 2, Water: 0.5, Grass: 0.5, Ground: 2, Rock: 2, Dragon: 0.5 },
  Electric: { Water: 2, Electric: 0.5, Grass: 0.5, Ground: 0, Flying: 2, Dragon: 0.5 },
  Grass: {
    Fire: 0.5,
    Water: 2,
    Grass: 0.5,
    Poison: 0.5,
    Ground: 2,
    Flying: 0.5,
    Bug: 0.5,
    Rock: 2,
    Dragon: 0.5,
    Steel: 0.5,
  },
  Ice: { Fire: 0.5, Water: 0.5, Grass: 2, Ice: 0.5, Ground: 2, Flying: 2, Dragon: 2, Steel: 0.5 },
  Fighting: {
    Normal: 2,
    Ice: 2,
    Poison: 0.5,
    Flying: 0.5,
    Psychic: 0.5,
    Bug: 0.5,
    Rock: 2,
    Ghost: 0,
    Steel: 2,
    Fairy: 0.5,
  },
  Poison: { Grass: 2, Poison: 0.5, Ground: 0.5, Rock: 0.5, Ghost: 0.5, Steel: 0, Fairy: 2 },
  Ground: { Fire: 2, Electric: 2, Grass: 0.5, Poison: 2, Flying: 0, Bug: 0.5, Rock: 2, Steel: 2 },
  Flying: { Electric: 0.5, Grass: 2, Fighting: 2, Bug: 2, Rock: 0.5, Steel: 0.5 },
  Psychic: { Fighting: 2, Poison: 2, Psychic: 0.5, Dark: 0, Steel: 0.5 },
  Bug: {
    Fire: 0.5,
    Grass: 2,
    Fighting: 0.5,
    Poison: 0.5,
    Flying: 0.5,
    Psychic: 2,
    Ghost: 0.5,
    Steel: 0.5,
    Fairy: 0.5,
  },
  Rock: { Fire: 2, Ice: 2, Fighting: 0.5, Ground: 0.5, Flying: 2, Bug: 2, Steel: 0.5 },
  Ghost: { Normal: 0, Psychic: 2, Ghost: 2, Dark: 0.5 },
  Dragon: { Dragon: 2, Steel: 0.5, Fairy: 0 },
  Steel: { Water: 0.5, Electric: 0.5, Ice: 2, Rock: 2, Steel: 0.5, Fairy: 2 },
  Fairy: { Fire: 0.5, Fighting: 2, Poison: 0.5, Dragon: 2, Dark: 2, Steel: 0.5 },
};

// Dynamic calculator helper: Get type weakness multipliers for defending types
export function getTypeWeaknesses(types: string[]): { [type: string]: number } {
  const result: { [type: string]: number } = {};
  const allTypes = Object.keys(TYPE_MAP);

  // Initialize multiplier 1.0 for all types
  allTypes.forEach((t) => {
    result[t] = 1.0;
  });

  types.forEach((defType) => {
    allTypes.forEach((atkType) => {
      let multiplier = 1.0;
      if (TYPE_CHART[atkType] && TYPE_CHART[atkType][defType] !== undefined) {
        multiplier = TYPE_CHART[atkType][defType];
      }
      result[atkType] *= multiplier;
    });
  });

  return result;
}

type Row = [number, string, string, number, string[], number[], number, number, string];
export function statsOf([hp, attack, defense, spAtk, spDef, speed]: number[]): PokemonStats {
  return { hp, attack, defense, spAtk, spDef, speed };
}
export const POKEMON_LIST: Pokemon[] = (catalog as Row[]).map(
  ([id, name, nameEn, generation, types, stats, height, weight, ability]) => ({
    id,
    name,
    nameEn,
    generation,
    types,
    stats: statsOf(stats),
    height,
    weight,
    ability,
    description: '',
  }),
);
export const species = new Map(POKEMON_LIST.map((p) => [p.id, p]));
export const total = (p: Pokemon) => Object.values(p.stats).reduce((a, b) => a + b, 0);
export const numberOf = (p: Pokemon) => (p.isCustom ? '原创' : '#' + String(p.id).padStart(4, '0'));
export const regions = [
  '全部世代',
  '一代 · 关都',
  '二代 · 城都',
  '三代 · 丰缘',
  '四代 · 神奥',
  '五代 · 合众',
  '六代 · 卡洛斯',
  '七代 · 阿罗拉',
  '八代 · 伽勒尔与洗翠',
  '九代 · 帕底亚',
  '十代 · 风与波',
];
// Announced partners have stable local keys only. No invented national identifiers or base stats.
export interface Partner {
  id: string;
  name: string;
  nameEn: string;
  types: string[];
  category: string;
  height: number;
  weight: number;
  ability: string;
  description: string;
  source: string;
  generation: 10;
  preview: true;
}
const official = 'https://www.pokemon.co.jp/ex/winds_waves/sc/pokemon/202602_0';
export const partners: Partner[] = [
  {
    id: 'browt',
    name: '叶眉鸟',
    nameEn: 'Browt',
    types: ['Grass'],
    category: '小鸡丁宝可梦',
    height: 0.3,
    weight: 3.5,
    ability: '茂盛',
    description: '眉毛上的叶片可以进行光合作用。它整天精力充沛地奔跑，偶尔也会犯迷糊。',
    source: official + '1/',
    generation: 10,
    preview: true,
  },
  {
    id: 'pombon',
    name: '博姆耿',
    nameEn: 'Pombon',
    types: ['Fire'],
    category: '小狗宝可梦',
    height: 0.4,
    weight: 6.7,
    ability: '猛火',
    description: '它天真又亲人。肺里的器官会产生热量，让喉咙下方泛起微光。',
    source: official + '2/',
    generation: 10,
    preview: true,
  },
  {
    id: 'gecqua',
    name: '妙澪儿',
    nameEn: 'Gecqua',
    types: ['Water'],
    category: '水壁虎宝可梦',
    height: 0.3,
    weight: 4.3,
    ability: '激流',
    description: '它能用尾巴射出会弹跳的水球。头脑灵活，擅长虚张声势。',
    source: official + '3/',
    generation: 10,
    preview: true,
  },
];
export type Entry = Pokemon | Partner;
export const preview = (p: Entry): p is Partner => 'preview' in p;
export const entryNumber = (p: Entry) => (preview(p) ? '第十世代' : numberOf(p));
