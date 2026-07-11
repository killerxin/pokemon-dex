/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Pokemon } from '../types/pokemon';

export type PTCGType =
  | 'Grass'
  | 'Fire'
  | 'Water'
  | 'Lightning'
  | 'Psychic'
  | 'Fighting'
  | 'Darkness'
  | 'Metal'
  | 'Dragon'
  | 'Colorless';

export interface PTCGAttack {
  name: string;
  nameEn: string;
  cost: PTCGType[];
  damage: string;
  effect: string;
}

export interface PTCGCardData {
  id: number;
  name: string;
  nameEn: string;
  ptcgType: PTCGType;
  hp: number;
  stage: 'Basic' | 'Stage 1' | 'Stage 2' | 'V' | 'ex' | 'MEGA';
  stageZh: string;
  evolvesFrom?: string;
  attacks: PTCGAttack[];
  ability?: { name: string; effect: string };
  weakness: PTCGType;
  resistance?: PTCGType;
  retreatCost: number;
  rarity: 'C' | 'U' | 'R' | 'RR' | 'UR' | 'SAR';
  rarityZh: string;
  cardNo: string;
  illustrator: string;
  variantIndex: number;
  variantName: string;
  variantDesc: string;
}

// Map of standard Pokémon types to PTCG types
export const MAP_TO_PTCG_TYPE: { [key: string]: PTCGType } = {
  Grass: 'Grass',
  Bug: 'Grass',
  Fire: 'Fire',
  Water: 'Water',
  Ice: 'Water',
  Electric: 'Lightning',
  Psychic: 'Psychic',
  Ghost: 'Psychic',
  Fairy: 'Psychic',
  Poison: 'Psychic',
  Fighting: 'Fighting',
  Rock: 'Fighting',
  Ground: 'Fighting',
  Dark: 'Darkness',
  Steel: 'Metal',
  Dragon: 'Dragon',
  Normal: 'Colorless',
  Flying: 'Colorless'
};

// Chinese translations for PTCG types
export const PTCG_TYPE_ZH: { [key in PTCGType]: string } = {
  Grass: '草',
  Fire: '火',
  Water: '水',
  Lightning: '雷',
  Psychic: '超能',
  Fighting: '斗',
  Darkness: '恶',
  Metal: '钢',
  Dragon: '龙',
  Colorless: '无'
};

// PTCG Type symbols/emojis
export const PTCG_TYPE_SYMBOL: { [key in PTCGType]: string } = {
  Grass: '🌿',
  Fire: '🔥',
  Water: '💧',
  Lightning: '⚡',
  Psychic: '🔮',
  Fighting: '👊',
  Darkness: '🌙',
  Metal: '⚙️',
  Dragon: '🐉',
  Colorless: '⭐'
};

// Styling for PTCG Card types
export interface PTCGTypeStyle {
  cardBg: string;
  accentColor: string;
  badgeBg: string;
  textColor: string;
  glowColor: string;
}

export const PTCG_TYPE_STYLES: { [key in PTCGType]: PTCGTypeStyle } = {
  Grass: {
    cardBg: 'from-emerald-600 via-green-600 to-emerald-800',
    accentColor: '#10b981',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    textColor: 'text-emerald-50',
    glowColor: 'rgba(16, 185, 129, 0.4)'
  },
  Fire: {
    cardBg: 'from-amber-600 via-red-600 to-rose-800',
    accentColor: '#ef4444',
    badgeBg: 'bg-red-500/20 text-red-300 border-red-500/30',
    textColor: 'text-red-50',
    glowColor: 'rgba(239, 68, 68, 0.4)'
  },
  Water: {
    cardBg: 'from-sky-500 via-blue-600 to-blue-800',
    accentColor: '#3b82f6',
    badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    textColor: 'text-blue-50',
    glowColor: 'rgba(59, 130, 246, 0.4)'
  },
  Lightning: {
    cardBg: 'from-yellow-400 via-amber-500 to-yellow-600',
    accentColor: '#f59e0b',
    badgeBg: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    textColor: 'text-yellow-50',
    glowColor: 'rgba(245, 158, 11, 0.4)'
  },
  Psychic: {
    cardBg: 'from-purple-600 via-fuchsia-700 to-violet-800',
    accentColor: '#a855f7',
    badgeBg: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    textColor: 'text-purple-50',
    glowColor: 'rgba(168, 85, 247, 0.4)'
  },
  Fighting: {
    cardBg: 'from-amber-800 via-orange-800 to-amber-950',
    accentColor: '#b45309',
    badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    textColor: 'text-amber-50',
    glowColor: 'rgba(180, 83, 9, 0.4)'
  },
  Darkness: {
    cardBg: 'from-zinc-800 via-slate-900 to-stone-950',
    accentColor: '#1f2937',
    badgeBg: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
    textColor: 'text-gray-50',
    glowColor: 'rgba(31, 41, 55, 0.4)'
  },
  Metal: {
    cardBg: 'from-slate-400 via-zinc-400 to-slate-600',
    accentColor: '#64748b',
    badgeBg: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    textColor: 'text-slate-100',
    glowColor: 'rgba(100, 116, 139, 0.4)'
  },
  Dragon: {
    cardBg: 'from-amber-600 via-amber-700 to-red-800',
    accentColor: '#d97706',
    badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    textColor: 'text-amber-50',
    glowColor: 'rgba(217, 119, 6, 0.4)'
  },
  Colorless: {
    cardBg: 'from-zinc-200 via-stone-300 to-stone-400 text-stone-900',
    accentColor: '#78716c',
    badgeBg: 'bg-stone-500/20 text-stone-700 border-stone-500/30',
    textColor: 'text-stone-900',
    glowColor: 'rgba(120, 113, 108, 0.2)'
  }
};

// Generate standard or procedural PTCG attacks based on type
function getAttacks(ptcgType: PTCGType, id: number, name: string, isLegendary: boolean): PTCGAttack[] {
  // Simple seed generator based on id
  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  const rand1 = seededRandom(id * 1.5);
  const rand2 = seededRandom(id * 2.5);

  const pool: { [key in PTCGType]: { primary: { n: string; e: string; d: number; eff: string }[]; secondary: { n: string; e: string; d: number; eff: string }[] } } = {
    Grass: {
      primary: [
        { n: '树叶', e: 'Leafage', d: 20, eff: '无追加效果。' },
        { n: '吸取', e: 'Absorb', d: 10, eff: '恢复这只宝可梦等同于造成伤害的生命值。' },
        { n: '藤鞭', e: 'Vine Whip', d: 30, eff: '无追加效果。' },
        { n: '麻痹粉', e: 'Stun Spore', d: 20, eff: '掷硬币。若为正面，则使对手的战斗宝可梦【麻痹】。' }
      ],
      secondary: [
        { n: '飞叶快刀', e: 'Razor Leaf', d: 70, eff: '无追加效果。' },
        { n: '日光束', e: 'Solar Beam', d: 130, eff: '下个回合，这只宝可梦无法使用此招式。' },
        { n: '终极吸取', e: 'Giga Drain', d: 90, eff: '恢复这只宝可梦【40】点生命值。' },
        { n: '巨木之锤', e: 'Wood Hammer', d: 160, eff: '这只宝可梦也受到【30】点伤害。' }
      ]
    },
    Fire: {
      primary: [
        { n: '火花', e: 'Ember', d: 30, eff: '选择这只宝可梦附有的1个火能量，将其丢弃。' },
        { n: '炽热燃烧', e: 'Searing Flame', d: 20, eff: '掷硬币。若为正面，则使对手的战斗宝可梦【灼伤】。' },
        { n: '火焰袭', e: 'Flame Charge', d: 20, eff: '从卡组寻找1个火能量附于这只宝可梦，并洗牌。' }
      ],
      secondary: [
        { n: '喷射火焰', e: 'Flamethrower', d: 90, eff: '丢弃这只宝可梦附有的1个火能量。' },
        { n: '大字爆炎', e: 'Fire Blast', d: 160, eff: '丢弃这只宝可梦附有的2个火能量。' },
        { n: '闪焰冲锋', e: 'Flare Blitz', d: 180, eff: '这只宝可梦受到【30】点伤害。' },
        { n: '红莲爆炎', e: 'Crimson Blaze', d: 220, eff: '丢弃这只宝可梦附有的所有能量。' }
      ]
    },
    Water: {
      primary: [
        { n: '水枪', e: 'Water Gun', d: 20, eff: '无追加效果。' },
        { n: '泡泡', e: 'Bubble', d: 10, eff: '掷硬币。若为正面，使对方战斗宝可梦【麻痹】。' },
        { n: '冰冻之风', e: 'Icy Wind', d: 20, eff: '对方战斗宝可梦现在【睡眠】。' }
      ],
      secondary: [
        { n: '水炮', e: 'Hydro Pump', d: 90, eff: '增加这只宝可梦附有的水能量数×20点伤害。' },
        { n: '冲浪', e: 'Surf', d: 80, eff: '无追加效果。' },
        { n: '暴风雪', e: 'Blizzard', d: 110, eff: '对对手的1只备战宝可梦也造成10点伤害。' },
        { n: '急冻光线', e: 'Ice Beam', d: 80, eff: '掷硬币。若为正面，则使对手的战斗宝可梦【麻痹】。' }
      ]
    },
    Lightning: {
      primary: [
        { n: '电击', e: 'Thunder Shock', d: 20, eff: '掷硬币。若为正面，则使对手的战斗宝可梦【麻痹】。' },
        { n: '充电', e: 'Charge', d: 0, eff: '从卡组选择1张雷能量卡，附于这只宝可梦身上。' },
        { n: '电光一闪', e: 'Quick Attack', d: 10, eff: '掷硬币。若为正面，追加30点伤害。' }
      ],
      secondary: [
        { n: '十万伏特', e: 'Thunderbolt', d: 120, eff: '丢弃这只宝可梦附有的所有能量。' },
        { n: '打雷', e: 'Thunder', d: 140, eff: '掷硬币。若为反面，这只宝可梦受到30点伤害。' },
        { n: '雷电猛击', e: 'Volt Tackle', d: 160, eff: '这只宝可梦也受到30点伤害。' },
        { n: '电磁加农', e: 'Zap Cannon', d: 130, eff: '下个回合，这只宝可梦无法使用此招式。' }
      ]
    },
    Psychic: {
      primary: [
        { n: '念力', e: 'Confusion', d: 20, eff: '掷硬币。若为正面，使对方战斗宝可梦【混乱】。' },
        { n: '精神波', e: 'Psywave', d: 10, eff: '造成等同于对手战斗宝可梦附有的能量数×20点的伤害。' },
        { n: '奇异之光', e: 'Confuse Ray', d: 10, eff: '对方战斗宝可梦现在【混乱】。' }
      ],
      secondary: [
        { n: '精神强念', e: 'Psychic', d: 80, eff: '追加对方附有的能量卡数量×30点的伤害。' },
        { n: '暗影球', e: 'Shadow Ball', d: 90, eff: '在对手的1只备战宝可梦身上放置3个伤害指示物。' },
        { n: '月亮之力', e: 'Moonblast', d: 70, eff: '在下个对手的回合，受到此招式的宝可梦造成的伤害-30。' },
        { n: '超能爆破', e: 'Psyburst', d: 140, eff: '掷硬币。若为反面，丢弃2个超能能量。' }
      ]
    },
    Fighting: {
      primary: [
        { n: '落石', e: 'Rock Throw', d: 20, eff: '无追加效果。' },
        { n: '泼沙', e: 'Sand Attack', d: 10, eff: '在下个对手的回合，受到此招式的宝可梦攻击掷硬币，若为反面则攻击失败。' },
        { n: '劈开', e: 'Slash', d: 30, eff: '无追加效果。' }
      ],
      secondary: [
        { n: '近身战', e: 'Close Combat', d: 130, eff: '在下个对手的回合，这只宝可梦受到来自招式的伤害+30。' },
        { n: '地震', e: 'Earthquake', d: 100, eff: '自己的所有备战宝可梦也受到20点伤害。' },
        { n: '岩崩', e: 'Rock Slide', d: 70, eff: '对对手的2只备战宝可梦也造成20点伤害。' },
        { n: '爆裂拳', e: 'Dynamic Punch', d: 120, eff: '这只宝可梦也受到20点伤害。' }
      ]
    },
    Darkness: {
      primary: [
        { n: '出奇一击', e: 'Feint Attack', d: 20, eff: '该招式的伤害不计算弱点、抵抗力及对方身上的任何效果。' },
        { n: '咬住', e: 'Bite', d: 30, eff: '无追加效果。' },
        { n: '大声咆哮', e: 'Snarl', d: 20, eff: '在下个对手的回合，受到此攻击的宝可梦造成的招式伤害-20点。' }
      ],
      secondary: [
        { n: '恶之波动', e: 'Dark Pulse', d: 80, eff: '增加自己的场上宝可梦附有的恶能量总数×20点的伤害。' },
        { n: '咬碎', e: 'Crunch', d: 90, eff: '丢弃对手战斗宝可梦身上的1个能量。' },
        { n: '黑夜爆裂', e: 'Night Daze', d: 120, eff: '无追加效果。' },
        { n: '恶魔毒爪', e: 'Fiendish Claw', d: 140, eff: '若对方宝可梦处于异常状态，则追加60点伤害。' }
      ]
    },
    Metal: {
      primary: [
        { n: '合金爪', e: 'Metal Claw', d: 20, eff: '无追加效果。' },
        { n: '钢翼', e: 'Steel Wing', d: 30, eff: '在下个对手的回合，这只宝可梦受到的伤害-20。' },
        { n: '铁壁', e: 'Iron Defense', d: 0, eff: '掷硬币。若为正面，在下个对手的回合，这只宝可梦不会受到伤害。' }
      ],
      secondary: [
        { n: '铁头', e: 'Iron Head', d: 80, eff: '掷硬币直至出现反面。每有一次正面，追加30点伤害。' },
        { n: '彗星拳', e: 'Meteor Mash', d: 100, eff: '在下个自己的回合，这只宝可梦使用的“彗星拳”伤害+50点。' },
        { n: '巨钢之尾', e: 'Iron Tail', d: 100, eff: '掷2次硬币，造成正面次数×100点的伤害。' },
        { n: '钢之粉碎', e: 'Metal Impact', d: 150, eff: '下个回合，这只宝可梦无法攻击。' }
      ]
    },
    Dragon: {
      primary: [
        { n: '龙之怒', e: 'Dragon Rage', d: 40, eff: '掷2次硬币，若全部为反面，则该招式失败。' },
        { n: '龙息', e: 'Dragon Breath', d: 30, eff: '掷硬币。若为正面，使对方战斗宝可梦【麻痹】。' },
        { n: '龙之爪', e: 'Dragon Claw', d: 50, eff: '无追加效果。' }
      ],
      secondary: [
        { n: '龙之波动', e: 'Dragon Pulse', d: 130, eff: '丢弃这只宝可梦附有的2个不同属性的能量。' },
        { n: '流星群', e: 'Draco Meteor', d: 150, eff: '对对手的1只备战宝可梦造成50点伤害。' },
        { n: '破坏光线', e: 'Hyper Beam', d: 160, eff: '丢弃对手战斗宝可梦身上附有的1个能量。' },
        { n: '霸王咆哮', e: 'Tyrant Roar', d: 200, eff: '在下个自己的回合，这只宝可梦无法使用此招式。' }
      ]
    },
    Colorless: {
      primary: [
        { n: '撞击', e: 'Tackle', d: 10, eff: '无追加效果。' },
        { n: '抓', e: 'Scratch', d: 10, eff: '无追加效果。' },
        { n: '拍击', e: 'Pound', d: 20, eff: '无追加效果。' },
        { n: '嚎叫', e: 'Growl', d: 0, eff: '在下个对手的回合，受到此招式的宝可梦攻击力降低20点。' }
      ],
      secondary: [
        { n: '巨体沉重', e: 'Heavy Impact', d: 80, eff: '无追加效果。' },
        { n: '终极冲击', e: 'Giga Impact', d: 150, eff: '在下个自己的回合，这只宝可梦无法使用招式。' },
        { n: '暴风', e: 'Hurricane', d: 100, eff: '将这只宝可梦身上附有的1个能量卡移回手牌。' },
        { n: '二连击', e: 'Double Slap', d: 50, eff: '掷2次硬币，造成正面次数×50点伤害。' }
      ]
    }
  };

  const pPool = pool[ptcgType].primary;
  const sPool = pool[ptcgType].secondary;

  const idx1 = Math.floor(rand1 * pPool.length);
  const idx2 = Math.floor(rand2 * sPool.length);

  const prim = pPool[idx1];
  const seco = sPool[idx2];

  let primDmg = prim.d;
  let secoDmg = seco.d;

  if (isLegendary) {
    primDmg += 20;
    secoDmg += 50;
  }

  // Cost generators
  const c1 = [ptcgType];
  if (rand1 > 0.5) c1.push('Colorless');

  const c2 = [ptcgType, ptcgType];
  if (rand2 > 0.3) c2.push(ptcgType);
  if (rand2 > 0.6) c2.push('Colorless');

  // Dragons require dual energy in PTCG
  if (ptcgType === 'Dragon') {
    const backupTypes: PTCGType[] = ['Fire', 'Water', 'Lightning', 'Psychic', 'Fighting'];
    const backupType = backupTypes[Math.floor(rand2 * backupTypes.length)];
    if (c2.length >= 2) {
      c2[1] = backupType;
    }
  }

  return [
    {
      name: prim.n,
      nameEn: prim.e,
      cost: c1 as PTCGType[],
      damage: primDmg > 0 ? String(primDmg) : '',
      effect: prim.eff
    },
    {
      name: seco.n,
      nameEn: seco.e,
      cost: c2 as PTCGType[],
      damage: String(secoDmg),
      effect: seco.eff
    }
  ];
}

// Map standard abilities to custom PTCG Abilities
export function getPTCGAbility(abilityName: string | undefined): { name: string; effect: string } | undefined {
  if (!abilityName) return undefined;

  const mapping: { [key: string]: string } = {
    '猛火': '当这只宝可梦附有火能量且其剩余HP在一半以下时，其招式对对手战斗宝可梦造成的伤害【+50】点。',
    '激流': '当这只宝可梦附有水能量且其剩余HP在一半以下时，其招式对对手战斗宝可梦造成的伤害【+50】点。',
    '茂盛': '当这只宝可梦附有草能量且其剩余HP在一半以下时，其招式对对手战斗宝可梦造成的伤害【+50】点。',
    '静电': '当这只宝可梦在战斗场上受到对手招式的伤害时，掷1次硬币。若为正面，则使对手的战斗宝可梦陷入【麻痹】状态。',
    '避雷针': '这只宝可梦不会受到来自对手雷属性宝可梦招式的伤害。',
    '威吓': '在自己的回合，当从手牌将这只宝可梦放置于备战区时，在下个对手的回合，对手战斗宝可梦造成的招式伤害【-30】点。',
    '压迫感': '只要这只宝可梦在战斗场上，对手战斗宝可梦使用招式所需的能量增加1个【无】能量。',
    '坚硬脑袋': '这只宝可梦不会受到由于自身招式造成的反冲伤害。',
    '加速': '在每个自己的回合，当从手牌附有能量卡至这只宝可梦身上时，你可以从卡组再选择1张基本能量附于其身上。',
    '天恩': '这只宝可梦使用招式时掷硬币的效果，正面判定必定成功，且效果加倍。',
    '沙隐': '只要这只宝可梦在战斗场上，对手招式判定的掷硬币若为反面，则该招式对这只宝可梦无效。',
    '同步': '当这只宝可梦陷入特殊状态（中毒、灼伤、混乱、麻痹、睡眠）时，对手的战斗宝可梦也陷入同样的特殊状态。',
    '恶作剧之心': '只要这只宝可梦在场，我方可以无视进化回合规则，刻不容缓地进化此宝可梦。'
  };

  const matchedEffect = mapping[abilityName];
  if (matchedEffect) {
    return { name: `特性：${abilityName}`, effect: matchedEffect };
  }

  // Generic ability if none matched
  const genericAbilities = [
    { name: '特性：王者气场', effect: '只要这只宝可梦在场，我方场上所有相同属性的宝可梦造成的伤害【+20】点。' },
    { name: '特性：能量激荡', effect: '在自己的回合中，当从手牌附有能量卡至这只宝可梦身上时，可以为这只宝可梦恢复30点生命值。' },
    { name: '特性：坚韧意志', effect: '这只宝可梦在受到对手招式伤害时，若HP会变为0，掷一次硬币。若为正面，则HP残留10点。' }
  ];

  // Seeded pick based on character code
  const idx = (abilityName.charCodeAt(0) || 0) % genericAbilities.length;
  return genericAbilities[idx];
}

// Generate PTCG Card properties for any Pokemon and its variants
export function generatePTCGCard(pokemon: Pokemon, variantIndex: number = 0): PTCGCardData {
  const { id, name, nameEn, types, stats, weight, isCustom, ability: gameAbility } = pokemon;

  // 1. Determine PTCG Type
  const primaryType = types[0] || 'Normal';
  const ptcgType = MAP_TO_PTCG_TYPE[primaryType] || 'Colorless';

  // 2. Determine Stage
  let stage: 'Basic' | 'Stage 1' | 'Stage 2' | 'V' | 'ex' | 'MEGA' = 'Basic';
  let stageZh = '基础宝可梦';
  let evolvesFrom: string | undefined;

  const totalStats = (Object.values(stats) as number[]).reduce((a, b) => a + b, 0);
  const isLegendary = id === 150 || id === 151 || id === 249 || id === 250 || id === 382 || id === 383 || id === 384 || id === 483 || id === 484 || id === 487 || id === 493 || id === 643 || id === 644 || id === 646 || id === 716 || id === 717 || id === 718 || id === 791 || id === 792 || id === 888 || id === 889 || id === 890 || id === 1007 || id === 1008 || totalStats >= 580;

  if (id >= 10000) {
    stage = 'MEGA';
    stageZh = 'MEGA 进化';
    const baseName = name.replace('超级', '').replace('X', '').replace('Y', '').trim();
    evolvesFrom = baseName;
  } else if (isLegendary) {
    stage = totalStats >= 640 ? 'ex' : 'V';
    stageZh = stage === 'ex' ? '传说 EX' : '宝可梦 V';
  } else if (pokemon.evolutionChain && pokemon.evolutionChain.length > 1) {
    const chain = pokemon.evolutionChain;
    const selfIdx = chain.indexOf(id);
    if (selfIdx === 1) {
      stage = 'Stage 1';
      stageZh = '1 阶进化';
      evolvesFrom = '前阶宝可梦';
    } else if (selfIdx >= 2) {
      stage = 'Stage 2';
      stageZh = '2 阶进化';
      evolvesFrom = '前阶宝可梦';
    }
  }

  // 3. Compute PTCG HP
  let baseHp = 50 + Math.floor((stats.hp / 250) * 120);
  if (stage === 'Stage 1') baseHp += 40;
  if (stage === 'Stage 2') baseHp += 80;
  if (stage === 'V' || stage === 'ex') baseHp += 120;
  if (stage === 'MEGA') baseHp += 140;

  let hp = Math.min(340, Math.max(30, Math.ceil(baseHp / 10) * 10));

  // 4. Attacks
  let attacks = getAttacks(ptcgType, id, name, isLegendary);

  // Variant Specific Customization
  let variantName = '标准对战卡';
  let variantDesc = '标准对战卡牌，具有平衡的HP和在赛制中实用的攻击招式。';
  let rarity: 'C' | 'U' | 'R' | 'RR' | 'UR' | 'SAR' = 'C';
  let rarityZh = '普通 (C)';
  let cardNo = `${String(id).padStart(3, '0')}/${isCustom ? 'FAC' : 'SV5M'}`;
  
  const defaultIllustrators = ['Mitsuhiro Arita', 'Kawayoo', '5ban Graphics', 'Ken Sugimori', 'Yusuke Ohmura', 'Toyste Beach', 'Saya Tsuruta', 'KirisAki'];
  let illustrator = defaultIllustrators[Math.floor(id % defaultIllustrators.length)];
  let ability: { name: string; effect: string } | undefined;

  if (variantIndex === 1) {
    // Variant 1: Special Illustration Rare (SAR)
    variantName = '特殊插画特卡 (ex / SAR)';
    variantDesc = '全图手绘插画版本，拥有华丽的艺术画面、更高的HP及特别的宝可梦特性。';
    stage = 'ex';
    stageZh = '传说 ex 特卡';
    hp = Math.max(220, Math.min(340, Math.ceil((baseHp + 50) / 10) * 10));
    
    // Different attacks using high seed
    attacks = getAttacks(ptcgType, id + 500, name, true);
    // Boost damages for SAR
    attacks = attacks.map(atk => {
      const dmgNum = parseInt(atk.damage, 10);
      if (!isNaN(dmgNum) && dmgNum > 0) {
        return { ...atk, damage: String(dmgNum + 30) };
      }
      return atk;
    });

    rarity = 'SAR';
    rarityZh = '特殊插画稀有 (SAR)';
    cardNo = `${String((id * 3) % 150 + 150).padStart(3, '0')}/${isCustom ? 'FACS' : 'SV5Ma'}`;
    
    const sarIllustrators = ['Shinji Kanda', 'Akira Egawa', 'Teeziro', 'Nagomi', 'DOM', 'OKACHEKE', 'Gemi', 'Sanosuke Sakuma'];
    illustrator = sarIllustrators[Math.floor((id + 3) % sarIllustrators.length)];
    
    // Add custom ability
    ability = getPTCGAbility(gameAbility || '斗志');
  } else if (variantIndex === 2) {
    // Variant 2: Classic Retro (Base Set style)
    variantName = '复古经典卡 (Retro)';
    variantDesc = '致敬1996年经典初版卡牌，卡面以羊皮纸质感以及经典的低数值和高对抗性为特色。';
    if (stage === 'ex' || stage === 'V') {
      stage = 'Stage 2';
      stageZh = '2 阶进化';
    }
    // Lower HP like in 1996
    hp = Math.max(40, Math.min(120, Math.ceil((baseHp * 0.7) / 10) * 10));
    
    // Classic Retro Attacks using different seed
    const retroAttacks = getAttacks(ptcgType, id + 200, name, false);
    attacks = retroAttacks.map(atk => {
      const dmgNum = parseInt(atk.damage, 10);
      if (!isNaN(dmgNum) && dmgNum > 0) {
        return { ...atk, damage: String(Math.max(10, Math.ceil((dmgNum * 0.6) / 10) * 10)) };
      }
      return atk;
    });

    rarity = 'R';
    rarityZh = '复古经典闪卡 (★ Holo)';
    cardNo = `${id}/102`;
    
    const retroIllustrators = ['Mitsuhiro Arita', 'Ken Sugimori', 'Kagemaru Himeno', 'Keiji Kinebuchi'];
    illustrator = retroIllustrators[Math.floor(id % retroIllustrators.length)];
  } else {
    // Standard Rarity Calculation
    if (isLegendary || stage === 'ex' || stage === 'V') {
      rarity = totalStats >= 600 ? 'UR' : 'RR';
      rarityZh = rarity === 'UR' ? '极超稀有 (UR)' : '双重稀有 (RR)';
    } else if (totalStats >= 500) {
      rarity = 'R';
      rarityZh = '稀有 (R)';
    } else if (totalStats >= 400 || stage === 'Stage 1') {
      rarity = 'U';
      rarityZh = '罕见 (U)';
    }
  }

  // 5. Weakness and Resistance
  const weaknessMap: { [key in PTCGType]: PTCGType } = {
    Grass: 'Fire',
    Fire: 'Water',
    Water: 'Lightning',
    Lightning: 'Fighting',
    Psychic: 'Darkness',
    Fighting: 'Psychic',
    Darkness: 'Fighting',
    Metal: 'Fire',
    Dragon: 'Psychic',
    Colorless: 'Fighting'
  };
  const weakness = weaknessMap[ptcgType];

  let resistance: PTCGType | undefined;
  if (ptcgType === 'Metal') resistance = 'Grass';
  if (ptcgType === 'Water') resistance = 'Fire';
  if (ptcgType === 'Colorless' && (primaryType === 'Flying' || types.includes('Flying'))) resistance = 'Fighting';

  // 6. Retreat Cost
  let retreatCost = 1;
  if (weight >= 100) retreatCost = 4;
  else if (weight >= 50) retreatCost = 3;
  else if (weight >= 20) retreatCost = 2;
  else if (stats.speed < 50) retreatCost = 2;

  return {
    id,
    name,
    nameEn,
    ptcgType,
    hp,
    stage,
    stageZh,
    evolvesFrom,
    attacks,
    ability,
    weakness,
    resistance,
    retreatCost,
    rarity,
    rarityZh,
    cardNo,
    illustrator,
    variantIndex,
    variantName,
    variantDesc
  };
}
