/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Pokemon } from '../types/pokemon';

export interface PokemonMove {
  name: string;
  nameEn: string;
  type: string;
  category: 'Physical' | 'Special' | 'Status' | '物理' | '特殊' | '变化';
  power: number | '-';
  accuracy: number | '-';
  pp: number;
  level?: number;
  tmLabel?: string;
  description: string;
}

// Complete library of typical moves per type
export const MOVES_BY_TYPE: {
  [type: string]: {
    levelUp: Omit<PokemonMove, 'level' | 'tmLabel'>[];
    tutor: Omit<PokemonMove, 'level' | 'tmLabel'>[];
    tmHm: Omit<PokemonMove, 'level' | 'tmLabel'>[];
  };
} = {
  Normal: {
    levelUp: [
      { name: '撞击', nameEn: 'Tackle', type: 'Normal', category: 'Physical', power: 40, accuracy: 100, pp: 35, description: '用整个身体撞向对手进行攻击。' },
      { name: '叫声', nameEn: 'Growl', type: 'Normal', category: 'Status', power: '-', accuracy: 100, pp: 40, description: '让对手听可爱的叫声，从而降低对手的攻击。' },
      { name: '拍击', nameEn: 'Pound', type: 'Normal', category: 'Physical', power: 40, accuracy: 100, pp: 35, description: '用长长的尾巴或手等拍打对手进行攻击。' },
      { name: '电光一闪', nameEn: 'Quick Attack', type: 'Normal', category: 'Physical', power: 40, accuracy: 100, pp: 30, description: '以迅雷不及掩耳之势扑向对手。必定能够先制攻击。' },
      { name: '摇尾巴', nameEn: 'Tail Whip', type: 'Normal', category: 'Status', power: '-', accuracy: 100, pp: 30, description: '向对手摇尾巴，使其防备松懈。降低对手的防御。' },
      { name: '猛撞', nameEn: 'Take Down', type: 'Normal', category: 'Physical', power: 90, accuracy: 85, pp: 20, description: '以惊人的气势撞向对手进行攻击。自己也会受到少许伤害。' },
      { name: '巨声', nameEn: 'Hyper Voice', type: 'Normal', category: 'Special', power: 90, accuracy: 100, pp: 10, description: '发出又吵又响的声音，向对手进行攻击并造成伤害。' },
      { name: '终极冲击', nameEn: 'Giga Impact', type: 'Normal', category: 'Physical', power: 150, accuracy: 90, pp: 5, description: '使出浑身力量突击对手。下一回合自己将无法动弹。' },
    ],
    tutor: [
      { name: '剑舞', nameEn: 'Swords Dance', type: 'Normal', category: 'Status', power: '-', accuracy: '-', pp: 20, description: '跳起战斗之舞激荡斗志。大幅提高自己的攻击。' },
      { name: '替身', nameEn: 'Substitute', type: 'Normal', category: 'Status', power: '-', accuracy: '-', pp: 10, description: '减少自己的HP，制造出自己的分身，作为自己的盾牌。' },
      { name: '变圆', nameEn: 'Defense Curl', type: 'Normal', category: 'Status', power: '-', accuracy: '-', pp: 40, description: '将身体蜷缩变圆，从而提高自己的防御。' },
    ],
    tmHm: [
      { name: '破坏光线', nameEn: 'Hyper Beam', type: 'Normal', category: 'Special', power: 150, accuracy: 90, pp: 5, description: '发射强力光线进行攻击。下一回合自己将无法动弹。' },
      { name: '守住', nameEn: 'Protect', type: 'Normal', category: 'Status', power: '-', accuracy: '-', pp: 10, description: '完全抵挡对手的攻击。连续使出则容易失败。' },
      { name: '泰山压顶', nameEn: 'Body Slam', type: 'Normal', category: 'Physical', power: 85, accuracy: 100, pp: 15, description: '用整个身体压住对手进行攻击。有时会让对手陷入麻痹状态。' },
    ]
  },
  Fire: {
    levelUp: [
      { name: '火花', nameEn: 'Ember', type: 'Fire', category: 'Special', power: 40, accuracy: 100, pp: 25, description: '发射小火星攻击对手。有时会让对手陷入灼伤状态。' },
      { name: '蓄能焰袭', nameEn: 'Flame Charge', type: 'Fire', category: 'Physical', power: 50, accuracy: 100, pp: 20, description: '让火焰覆盖全身，向对手发动撞击。攻击后自己的速度会提高。' },
      { name: '火焰轮', nameEn: 'Flame Wheel', type: 'Fire', category: 'Physical', power: 60, accuracy: 100, pp: 25, description: '让火焰覆盖全身，撞向对手。有时会让对手陷入灼伤状态。' },
      { name: '喷射火焰', nameEn: 'Flamethrower', type: 'Fire', category: 'Special', power: 90, accuracy: 100, pp: 15, description: '喷出猛烈的火焰进行攻击。有时会让对手陷入灼伤状态。' },
      { name: '烈火深渊', nameEn: 'Inferno', type: 'Fire', category: 'Special', power: 100, accuracy: 50, pp: 5, description: '用一团烈火包裹住对手。命中后必定会让对手陷入灼伤状态。' },
      { name: '大字爆炎', nameEn: 'Fire Blast', type: 'Fire', category: 'Special', power: 110, accuracy: 85, pp: 5, description: '用大字形状的强力火焰烧尽对手。有时会让对手陷入灼伤状态。' },
      { name: '闪焰冲锋', nameEn: 'Flare Blitz', type: 'Fire', category: 'Physical', power: 120, accuracy: 100, pp: 15, description: '让火焰覆盖全身，撞向对手。自己也会承受反作用力伤害。' }
    ],
    tutor: [
      { name: '火之誓约', nameEn: 'Fire Pledge', type: 'Fire', category: 'Special', power: 80, accuracy: 100, pp: 10, description: '用火之柱攻击对手。和草或水之誓约组合使用，会产生特殊效果。' },
      { name: '爆炸烈焰', nameEn: 'Blast Burn', type: 'Fire', category: 'Special', power: 150, accuracy: 90, pp: 5, description: '用爆裂火焰烧尽对手。下一回合自己将无法动弹。' },
      { name: '热风', nameEn: 'Heat Wave', type: 'Fire', category: 'Special', power: 95, accuracy: 90, pp: 10, description: '将滚烫的热风吹向对手进行攻击。有时会让对手陷入灼伤状态。' }
    ],
    tmHm: [
      { name: '过热', nameEn: 'Overheat', type: 'Fire', category: 'Special', power: 130, accuracy: 90, pp: 5, description: '使出浑身解数喷出猛烈的烈火。使出后自己的特攻会大幅降低。' },
      { name: '鬼火', nameEn: 'Will-O-Wisp', type: 'Fire', category: 'Status', power: '-', accuracy: 85, pp: 15, description: '放出怪异的火焰。让对手陷入灼伤状态。' },
      { name: '喷射火焰', nameEn: 'Flamethrower', type: 'Fire', category: 'Special', power: 90, accuracy: 100, pp: 15, description: '喷出猛烈的火焰进行攻击。有时会让对手陷入灼伤状态。' }
    ]
  },
  Water: {
    levelUp: [
      { name: '水枪', nameEn: 'Water Gun', type: 'Water', category: 'Special', power: 40, accuracy: 100, pp: 25, description: '向对手喷射猛烈的水流进行攻击。' },
      { name: '水之波动', nameEn: 'Water Pulse', type: 'Water', category: 'Special', power: 60, accuracy: 100, pp: 20, description: '用水的震动波攻击对手。有时会让对手陷入混乱状态。' },
      { name: '潮旋', nameEn: 'Whirlpool', type: 'Water', category: 'Special', power: 35, accuracy: 85, pp: 15, description: '将对手困在强烈的漩涡中数回合，造成持续伤害并使其无法逃跑。' },
      { name: '水流裂破', nameEn: 'Liquidation', type: 'Water', category: 'Physical', power: 85, accuracy: 100, pp: 10, description: '用水之力量撞击对手。有时会降低对手的防御。' },
      { name: '冲浪', nameEn: 'Surf', type: 'Water', category: 'Special', power: 90, accuracy: 100, pp: 15, description: '利用巨浪击打对手。在水面上移动时也能够使用。' },
      { name: '水炮', nameEn: 'Hydro Pump', type: 'Water', category: 'Special', power: 110, accuracy: 80, pp: 5, description: '向对手喷射大量水柱进行攻击。' }
    ],
    tutor: [
      { name: '水之誓约', nameEn: 'Water Pledge', type: 'Water', category: 'Special', power: 80, accuracy: 100, pp: 10, description: '用水之柱攻击对手。和火或草之誓约组合使用，会产生特殊效果。' },
      { name: '加农水炮', nameEn: 'Hydro Cannon', type: 'Water', category: 'Special', power: 150, accuracy: 90, pp: 5, description: '发射巨大的水弹进行攻击。下一回合自己将无法动弹。' },
      { name: '水之波动', nameEn: 'Water Pulse', type: 'Water', category: 'Special', power: 60, accuracy: 100, pp: 20, description: '用水的震动波攻击对手。有时会让对手陷入混乱状态。' }
    ],
    tmHm: [
      { name: '热水', nameEn: 'Scald', type: 'Water', category: 'Special', power: 80, accuracy: 100, pp: 15, description: '喷射滚烫的热水。有时会让对手陷入灼伤状态。' },
      { name: '攀瀑', nameEn: 'Waterfall', type: 'Water', category: 'Physical', power: 80, accuracy: 100, pp: 15, description: '积蓄强力水流向瀑布一样逆流而上撞击对手。有时会让对手畏缩。' },
      { name: '水炮', nameEn: 'Hydro Pump', type: 'Water', category: 'Special', power: 110, accuracy: 80, pp: 5, description: '向对手喷射大量水柱进行攻击。' }
    ]
  },
  Grass: {
    levelUp: [
      { name: '吸取', nameEn: 'Absorb', type: 'Grass', category: 'Special', power: 20, accuracy: 100, pp: 25, description: '吸取对手的养分进行攻击。可以回复给予对手伤害的一半HP。' },
      { name: '寄生种子', nameEn: 'Leech Seed', type: 'Grass', category: 'Status', power: '-', accuracy: 90, pp: 10, description: '在对手身上寄生种子，每回合吸取其HP，并回复自己的HP。' },
      { name: '藤鞭', nameEn: 'Vine Whip', type: 'Grass', category: 'Physical', power: 45, accuracy: 100, pp: 25, description: '用长长的藤鞭抽打对手进行攻击。' },
      { name: '剃刀叶', nameEn: 'Razor Leaf', type: 'Grass', category: 'Physical', power: 55, accuracy: 95, pp: 25, description: '发射锐利的叶片切碎对手。容易击中要害。' },
      { name: '终极吸取', nameEn: 'Giga Drain', type: 'Grass', category: 'Special', power: 75, accuracy: 100, pp: 10, description: '吸取对手的养分进行攻击。可以回复给予对手伤害的一半HP。' },
      { name: '能量球', nameEn: 'Energy Ball', type: 'Grass', category: 'Special', power: 90, accuracy: 100, pp: 10, description: '汇聚自然力量发射，有时会降低对手的特防。' },
      { name: '日光束', nameEn: 'Solar Beam', type: 'Grass', category: 'Special', power: 120, accuracy: 100, pp: 10, description: '第一回合吸收阳光，第二回合发射光束进行攻击。' }
    ],
    tutor: [
      { name: '草之誓约', nameEn: 'Grass Pledge', type: 'Grass', category: 'Special', power: 80, accuracy: 100, pp: 10, description: '用草之柱攻击对手。和水或火之誓约组合使用，会产生特殊效果。' },
      { name: '疯狂植物', nameEn: 'Frenzy Plant', type: 'Grass', category: 'Special', power: 150, accuracy: 90, pp: 5, description: '用巨大的植物鞭挞对手。下一回合自己将无法动弹。' },
      { name: '种子炸弹', nameEn: 'Seed Bomb', type: 'Grass', category: 'Physical', power: 80, accuracy: 100, pp: 15, description: '从上方砸下外壳坚硬的大种子对周围进行大范围轰炸。' }
    ],
    tmHm: [
      { name: '飞叶风暴', nameEn: 'Leaf Storm', type: 'Grass', category: 'Special', power: 130, accuracy: 90, pp: 5, description: '卷起尖锐的绿叶风暴攻击对手。使出后自己的特攻会大幅降低。' },
      { name: '日光束', nameEn: 'Solar Beam', type: 'Grass', category: 'Special', power: 120, accuracy: 100, pp: 10, description: '第一回合吸收阳光，第二回合发射光束进行攻击。' },
      { name: '终极吸取', nameEn: 'Giga Drain', type: 'Grass', category: 'Special', power: 75, accuracy: 100, pp: 10, description: '吸取对手的养分进行攻击。可以回复给予对手伤害的一半HP。' }
    ]
  },
  Electric: {
    levelUp: [
      { name: '电击', nameEn: 'Thunder Shock', type: 'Electric', category: 'Special', power: 40, accuracy: 100, pp: 30, description: '发出微弱的电击攻击对手。有时会让对手陷入麻痹状态。' },
      { name: '电磁波', nameEn: 'Thunder Wave', type: 'Electric', category: 'Status', power: '-', accuracy: 90, pp: 20, description: '发出微弱的电磁波，使对手陷入麻痹状态。' },
      { name: '火花电击', nameEn: 'Spark', type: 'Electric', category: 'Physical', power: 65, accuracy: 100, pp: 20, description: '带电撞向对手。有时会让对手陷入麻痹状态。' },
      { name: '电球', nameEn: 'Electro Ball', type: 'Electric', category: 'Special', power: '-', accuracy: 100, pp: 10, description: '扔出电气能量球。自己速度比对手越快，招式威力就越大。' },
      { name: '十万伏特', nameEn: 'Thunderbolt', type: 'Electric', category: 'Special', power: 90, accuracy: 100, pp: 15, description: '放出强力电击进行攻击。有时会让对手陷入麻痹状态。' },
      { name: '放电', nameEn: 'Discharge', type: 'Electric', category: 'Special', power: 80, accuracy: 100, pp: 15, description: '用强烈的电流攻击周围所有的宝可梦。有时会让对手陷入麻痹状态。' },
      { name: '打雷', nameEn: 'Thunder', type: 'Electric', category: 'Special', power: 110, accuracy: 70, pp: 10, description: '向对手落下一道巨大的雷电进行攻击。有时会让对手陷入麻痹状态。' }
    ],
    tutor: [
      { name: '电网', nameEn: 'Electroweb', type: 'Electric', category: 'Special', power: 55, accuracy: 95, pp: 15, description: '用带电的网捕捉对手。命中后会降低对手的速度。' },
      { name: '雷电拳', nameEn: 'Thunder Punch', type: 'Electric', category: 'Physical', power: 75, accuracy: 100, pp: 15, description: '将电流汇聚到拳头上，使出雷电拳。有时会让对手陷入麻痹状态。' }
    ],
    tmHm: [
      { name: '伏特替换', nameEn: 'Volt Switch', type: 'Electric', category: 'Special', power: 70, accuracy: 100, pp: 20, description: '攻击后退回到精灵球中，和后备宝可梦进行替换。' },
      { name: '疯狂伏特', nameEn: 'Wild Charge', type: 'Electric', category: 'Physical', power: 90, accuracy: 100, pp: 15, description: '全身带电猛撞对手。自己也会承受少许反作用力伤害。' },
      { name: '十万伏特', nameEn: 'Thunderbolt', type: 'Electric', category: 'Special', power: 90, accuracy: 100, pp: 15, description: '放出强力电击进行攻击。有时会让对手陷入麻痹状态。' }
    ]
  },
  Ice: {
    levelUp: [
      { name: '细雪', nameEn: 'Powder Snow', type: 'Ice', category: 'Special', power: 40, accuracy: 100, pp: 25, description: '将冰雪吹向对手进行攻击。有时会让对手陷入冰冻状态。' },
      { name: '冰砾', nameEn: 'Ice Shard', type: 'Ice', category: 'Physical', power: 40, accuracy: 100, pp: 30, description: '瞬间制造出冰砾，以极快的速度掷向对手。必定能先制攻击。' },
      { name: '冰冻之风', nameEn: 'Icy Wind', type: 'Ice', category: 'Special', power: 55, accuracy: 95, pp: 15, description: '吹出极冷之风进行攻击，必定会降低对手的速度。' },
      { name: '冰冻拳', nameEn: 'Ice Punch', type: 'Ice', category: 'Physical', power: 75, accuracy: 100, pp: 15, description: '将冰冷的力量汇聚于拳头上使出铁拳。有时会让对手陷入冰冻。' },
      { name: '冰冻光束', nameEn: 'Ice Beam', type: 'Ice', category: 'Special', power: 90, accuracy: 100, pp: 10, description: '发射极度冷气光束。有时会让对手陷入冰冻状态。' },
      { name: '暴风雪', nameEn: 'Blizzard', type: 'Ice', category: 'Special', power: 110, accuracy: 70, pp: 5, description: '卷起暴风雪袭击对手。在冰雹天气下必定命中。' }
    ],
    tutor: [
      { name: '冰冻之风', nameEn: 'Icy Wind', type: 'Ice', category: 'Special', power: 55, accuracy: 95, pp: 15, description: '吹出极冷之风进行攻击，必定会降低对手的速度。' },
      { name: '极光幕', nameEn: 'Aurora Veil', type: 'Ice', category: 'Status', power: '-', accuracy: '-', pp: 5, description: '在冰雹/下雪天气下使用，大幅减弱对手给予的物理和特殊伤害。' }
    ],
    tmHm: [
      { name: '冰冻光束', nameEn: 'Ice Beam', type: 'Ice', category: 'Special', power: 90, accuracy: 100, pp: 10, description: '发射极度冷气光束。有时会让对手陷入冰冻状态。' },
      { name: '暴风雪', nameEn: 'Blizzard', type: 'Ice', category: 'Special', power: 110, accuracy: 70, pp: 5, description: '卷起暴风雪袭击对手。在冰雹天气下必定命中。' }
    ]
  },
  Fighting: {
    levelUp: [
      { name: '下盘踢', nameEn: 'Low Sweep', type: 'Fighting', category: 'Physical', power: 65, accuracy: 100, pp: 20, description: '瞄准对手的脚部进行横扫。必定降低对手的速度。' },
      { name: '发劲', nameEn: 'Force Palm', type: 'Fighting', category: 'Physical', power: 60, accuracy: 100, pp: 10, description: '对身体施加冲击波进行攻击。有时会让对手陷入麻痹状态。' },
      { name: '劈瓦', nameEn: 'Brick Break', type: 'Fighting', category: 'Physical', power: 75, accuracy: 100, pp: 15, description: '用坚硬的手刀砸向对手。还能破坏光墙和反射壁等屏幕。' },
      { name: '波导弹', nameEn: 'Aura Sphere', type: 'Fighting', category: 'Special', power: 80, accuracy: '-', pp: 20, description: '汇聚体内波导力量发射。招式必定能击中对手。' },
      { name: '近身战', nameEn: 'Close Combat', type: 'Fighting', category: 'Physical', power: 120, accuracy: 100, pp: 5, description: '放弃防御全力突击对手。使出后自己的防御和特防会降低。' },
      { name: '真气拳', nameEn: 'Focus Punch', type: 'Fighting', category: 'Physical', power: 150, accuracy: 100, pp: 20, description: '集中精神使出威力极其惊人的一击。若在集气时受到伤害则会畏缩。' }
    ],
    tutor: [
      { name: '吸取拳', nameEn: 'Drain Punch', type: 'Fighting', category: 'Physical', power: 75, accuracy: 100, pp: 10, description: '挥出强力的一拳。可以回复所造成伤害一半的HP。' },
      { name: '真气拳', nameEn: 'Focus Punch', type: 'Fighting', category: 'Physical', power: 150, accuracy: 100, pp: 20, description: '集中精神使出威力极其惊人的一击。若在集气时受到伤害则会畏缩。' }
    ],
    tmHm: [
      { name: '真气弹', nameEn: 'Focus Blast', type: 'Fighting', category: 'Special', power: 120, accuracy: 70, pp: 5, description: '集中体内的气能量发射。有时会降低对手的特防。' },
      { name: '健美', nameEn: 'Bulk Up', type: 'Fighting', category: 'Status', power: '-', accuracy: '-', pp: 20, description: '绷紧全身肌肉，从而提高自己的攻击和防御。' }
    ]
  },
  Poison: {
    levelUp: [
      { name: '毒针', nameEn: 'Poison Sting', type: 'Poison', category: 'Physical', power: 15, accuracy: 100, pp: 35, description: '用带毒的锋利针刺刺入对手进行攻击。有时会让对手陷入中毒状态。' },
      { name: '烟幕', nameEn: 'Smog', type: 'Poison', category: 'Special', power: 30, accuracy: 70, pp: 20, description: '喷出毒瓦斯烟幕进行攻击。有时会让对手陷入中毒状态。' },
      { name: '剧毒牙', nameEn: 'Poison Fang', type: 'Poison', category: 'Physical', power: 50, accuracy: 100, pp: 15, description: '用带毒的尖牙咬住对手。有时会让对手陷入剧毒状态。' },
      { name: '毒液冲击', nameEn: 'Venoshock', type: 'Poison', category: 'Special', power: 65, accuracy: 100, pp: 10, description: '泼洒特殊的毒液。如果对手已处于中毒状态，威力会翻倍。' },
      { name: '毒击', nameEn: 'Poison Jab', type: 'Poison', category: 'Physical', power: 80, accuracy: 100, pp: 20, description: '用带毒的触手或手臂猛刺对手。有时会让对手陷入中毒状态。' },
      { name: '垃圾射击', nameEn: 'Gunk Shot', type: 'Poison', category: 'Physical', power: 120, accuracy: 80, pp: 5, description: '扔出肮脏的垃圾进行攻击。有时会让对手陷入中毒状态。' }
    ],
    tutor: [
      { name: '毒击', nameEn: 'Poison Jab', type: 'Poison', category: 'Physical', power: 80, accuracy: 100, pp: 20, description: '用带毒的触手或手臂猛刺对手。有时会让对手陷入中毒状态。' },
      { name: '污泥波', nameEn: 'Sludge Wave', type: 'Poison', category: 'Special', power: 95, accuracy: 100, pp: 10, description: '用污泥波浪席卷周围所有的宝可梦。有时会使其陷入中毒状态。' }
    ],
    tmHm: [
      { name: '剧毒', nameEn: 'Toxic', type: 'Poison', category: 'Status', power: '-', accuracy: 90, pp: 10, description: '让对手陷入剧毒状态。剧毒伤害会随着回合数而递增。' },
      { name: '污泥炸弹', nameEn: 'Sludge Bomb', type: 'Poison', category: 'Special', power: 90, accuracy: 100, pp: 10, description: '喷射污泥脏弹。有时会让对手陷入中毒状态。' }
    ]
  },
  Ground: {
    levelUp: [
      { name: '泥巴射击', nameEn: 'Mud Shot', type: 'Ground', category: 'Special', power: 55, accuracy: 95, pp: 15, description: '向对手投掷泥块进行攻击。必定会降低对手的速度。' },
      { name: '重踏', nameEn: 'Bulldoze', type: 'Ground', category: 'Physical', power: 60, accuracy: 100, pp: 20, description: '踩踏地面攻击周围。必定会降低对手的速度。' },
      { name: '挖洞', nameEn: 'Dig', type: 'Ground', category: 'Physical', power: 80, accuracy: 100, pp: 10, description: '第一回合钻入地下，第二回合钻出地面进行猛烈撞击。' },
      { name: '大地之力', nameEn: 'Earth Power', type: 'Ground', category: 'Special', power: 90, accuracy: 100, pp: 10, description: '释放大地的力量，有时会降低对手的特防。' },
      { name: '地震', nameEn: 'Earthquake', type: 'Ground', category: 'Physical', power: 100, accuracy: 100, pp: 10, description: '引发大范围地震，对地面的宝可梦造成极其沉重的打击。' }
    ],
    tutor: [
      { name: '大地之力', nameEn: 'Earth Power', type: 'Ground', category: 'Special', power: 90, accuracy: 100, pp: 10, description: '释放大地的力量，有时会降低对手的特防。' },
      { name: '重力', nameEn: 'Gravity', type: 'Ground', category: 'Status', power: '-', accuracy: '-', pp: 5, description: '使全场的重力变强。飞行的宝可梦会落到地面，招式命中率也会提高。' }
    ],
    tmHm: [
      { name: '地震', nameEn: 'Earthquake', type: 'Ground', category: 'Physical', power: 100, accuracy: 100, pp: 10, description: '引发大范围地震，对地面的宝可梦造成极其沉重的打击。' },
      { name: '沙暴', nameEn: 'Sandstorm', type: 'Ground', category: 'Status', power: '-', accuracy: '-', pp: 10, description: '扬起沙暴持续5回合。每回合会对非岩石/地面/钢属性的宝可梦造成伤害。' }
    ]
  },
  Flying: {
    levelUp: [
      { name: '起风', nameEn: 'Gust', type: 'Flying', category: 'Special', power: 40, accuracy: 100, pp: 35, description: '刮起狂风扇向对手造成伤害。' },
      { name: '啄', nameEn: 'Peck', type: 'Flying', category: 'Physical', power: 35, accuracy: 100, pp: 35, description: '用锐利的喙或角戳向对手。' },
      { name: '翅膀攻击', nameEn: 'Wing Attack', type: 'Flying', category: 'Physical', power: 60, accuracy: 100, pp: 35, description: '大大张开翅膀直接扇击对手造成伤害。' },
      { name: '空气斩', nameEn: 'Air Slash', type: 'Flying', category: 'Special', power: 75, accuracy: 95, pp: 15, description: '用连空气都能切碎的锐利风刃劈开对手。有时会让对手畏缩。' },
      { name: '勇鸟猛攻', nameEn: 'Brave Bird', type: 'Flying', category: 'Physical', power: 120, accuracy: 100, pp: 15, description: '收拢翅膀，以极高速度俯冲猛烈撞击对手。自己也会承受大量反伤。' },
      { name: '暴风', nameEn: 'Hurricane', type: 'Flying', category: 'Special', power: 110, accuracy: 70, pp: 10, description: '刮起猛烈的风暴席卷对手。有时会让对手混乱。' }
    ],
    tutor: [
      { name: '顺风', nameEn: 'Tailwind', type: 'Flying', category: 'Status', power: '-', accuracy: '-', pp: 15, description: '刮起顺风，在4回合内使我方全体宝可梦的速度翻倍。' },
      { name: '羽栖', nameEn: 'Roost', type: 'Flying', category: 'Status', power: '-', accuracy: '-', pp: 5, description: '落到地面使身体得以休息。回复自己最大HP的一半。' }
    ],
    tmHm: [
      { name: '飞翔', nameEn: 'Fly', type: 'Flying', category: 'Physical', power: 90, accuracy: 95, pp: 15, description: '第一回合飞向高空，第二回合俯冲撞击对手。可在大地图上飞往去过的城镇。' },
      { name: '燕返', nameEn: 'Aerial Ace', type: 'Flying', category: 'Physical', power: 60, accuracy: '-', pp: 20, description: '以敏捷的速度戏弄对手并劈开。招式必定能命中对手。' }
    ]
  },
  Psychic: {
    levelUp: [
      { name: '念力', nameEn: 'Confusion', type: 'Psychic', category: 'Special', power: 50, accuracy: 100, pp: 25, description: '释放微弱的超能力。有时会让对手陷入混乱状态。' },
      { name: '幻象光线', nameEn: 'Psybeam', type: 'Psychic', category: 'Special', power: 65, accuracy: 100, pp: 20, description: '发射神奇的幻之光束攻击对手。有时会让对手陷入混乱。' },
      { name: '意念头锤', nameEn: 'Zen Headbutt', type: 'Psychic', category: 'Physical', power: 80, accuracy: 90, pp: 15, description: '将超能力能量集中在额头使出撞击。有时会让对手畏缩。' },
      { name: '精神强念', nameEn: 'Psychic', type: 'Psychic', category: 'Special', power: 90, accuracy: 100, pp: 10, description: '用强大且实质化的精神力碾碎对手。有时会降低对手的特防。' },
      { name: '冥想', nameEn: 'Calm Mind', type: 'Psychic', category: 'Status', power: '-', accuracy: '-', pp: 20, description: '静心冥想来凝聚意志。从而提高自己的特攻和特防。' }
    ],
    tutor: [
      { name: '意念头锤', nameEn: 'Zen Headbutt', type: 'Psychic', category: 'Physical', power: 80, accuracy: 90, pp: 15, description: '将超能力能量集中在额头使出撞击。有时会让对手畏缩。' },
      { name: '光墙', nameEn: 'Light Screen', type: 'Psychic', category: 'Status', power: '-', accuracy: '-', pp: 30, description: '在5回合内筑起一面光墙，减弱我方所受到的特殊伤害。' }
    ],
    tmHm: [
      { name: '精神强念', nameEn: 'Psychic', type: 'Psychic', category: 'Special', power: 90, accuracy: 100, pp: 10, description: '用强大且实质化的精神力碾碎对手。有时会降低对手的特防。' },
      { name: '反射壁', nameEn: 'Reflect', type: 'Psychic', category: 'Status', power: '-', accuracy: '-', pp: 20, description: '在5回合内筑起一面反射壁，减弱我方所受到的物理伤害。' }
    ]
  },
  Bug: {
    levelUp: [
      { name: '吐丝', nameEn: 'String Shot', type: 'Bug', category: 'Status', power: '-', accuracy: 95, pp: 40, description: '吐出大量丝线缠绕。大幅度降低对手的速度。' },
      { name: '虫咬', nameEn: 'Bug Bite', type: 'Bug', category: 'Physical', power: 60, accuracy: 100, pp: 20, description: '咬住对手进行攻击。如果对手携带了树果，则能夺取并吃掉其效果。' },
      { name: '虫之抵抗', nameEn: 'Struggle Bug', type: 'Bug', category: 'Special', power: 50, accuracy: 100, pp: 20, description: '发起抵抗并进行挣扎。必定会降低对手的特攻。' },
      { name: '十字剪', nameEn: 'X-Scissor', type: 'Bug', category: 'Physical', power: 80, accuracy: 100, pp: 15, description: '像剪刀一样挥舞双爪/镰刀。劈开对手造成极大的物理伤害。' },
      { name: '虫鸣', nameEn: 'Bug Buzz', type: 'Bug', category: 'Special', power: 90, accuracy: 100, pp: 10, description: '通过高频振动空气发出虫鸣波。有时会降低对手的特防。' }
    ],
    tutor: [
      { name: '虫咬', nameEn: 'Bug Bite', type: 'Bug', category: 'Physical', power: 60, accuracy: 100, pp: 20, description: '咬住对手进行攻击。如果对手携带了树果，则能夺取并吃掉其效果。' },
      { name: '信号光线', nameEn: 'Signal Beam', type: 'Bug', category: 'Special', power: 75, accuracy: 100, pp: 15, description: '发射奇怪而闪烁的光芒攻击对手。有时会让对手混乱。' }
    ],
    tmHm: [
      { name: '急速折返', nameEn: 'U-turn', type: 'Bug', category: 'Physical', power: 70, accuracy: 100, pp: 20, description: '在攻击对手后迅速退回并和后备宝可梦进行交换。' },
      { name: '十字剪', nameEn: 'X-Scissor', type: 'Bug', category: 'Physical', power: 80, accuracy: 100, pp: 15, description: '像剪刀一样挥舞双爪/镰刀。劈开对手造成极大的物理伤害。' }
    ]
  },
  Rock: {
    levelUp: [
      { name: '落石', nameEn: 'Rock Throw', type: 'Rock', category: 'Physical', power: 50, accuracy: 90, pp: 15, description: '拿起坚硬的落石投掷砸向对手。' },
      { name: '击落', nameEn: 'Smack Down', type: 'Rock', category: 'Physical', power: 50, accuracy: 100, pp: 15, description: '扔石块击落对手。处于飞行状态的宝可梦会被击落地面。' },
      { name: '岩石打磨', nameEn: 'Rock Polish', type: 'Rock', category: 'Status', power: '-', accuracy: '-', pp: 20, description: '打磨身体减少空气阻力。大幅度提高自己的速度。' },
      { name: '岩崩', nameEn: 'Rock Slide', type: 'Rock', category: 'Physical', power: 75, accuracy: 90, pp: 10, description: '向对手砸下坚硬的岩石山崩。有时会让对手畏缩。' },
      { name: '尖石攻击', nameEn: 'Stone Edge', type: 'Rock', category: 'Physical', power: 100, accuracy: 80, pp: 5, description: '用尖锐的岩石长枪刺穿对手。极易击中其要害。' }
    ],
    tutor: [
      { name: '隐形岩', nameEn: 'Stealth Rock', type: 'Rock', category: 'Status', power: '-', accuracy: '-', pp: 20, description: '在我方场上撒下漂浮的岩石。对手替换出的宝可梦将承受岩石属性伤害。' },
      { name: '沙暴', nameEn: 'Sandstorm', type: 'Rock', category: 'Status', power: '-', accuracy: '-', pp: 10, description: '扬起暴风沙，在5回合内使非岩石/地面/钢属性的宝可梦持续受到伤害。' }
    ],
    tmHm: [
      { name: '尖石攻击', nameEn: 'Stone Edge', type: 'Rock', category: 'Physical', power: 100, accuracy: 80, pp: 5, description: '用尖锐的岩石长枪刺穿对手。极易击中其要害。' },
      { name: '岩石封锁', nameEn: 'Rock Tomb', type: 'Rock', category: 'Physical', power: 60, accuracy: 95, pp: 15, description: '扔出岩石封锁对手的退路。必定会降低对手的速度。' }
    ]
  },
  Ghost: {
    levelUp: [
      { name: '舔舌头', nameEn: 'Lick', type: 'Ghost', category: 'Physical', power: 30, accuracy: 100, pp: 30, description: '用长舌头舔舐进行攻击。有时会使对手陷入麻痹状态。' },
      { name: '奇异之光', nameEn: 'Confuse Ray', type: 'Ghost', category: 'Status', power: '-', accuracy: 100, pp: 10, description: '用诡异的光线欺骗对手，使其陷入不可名状的混乱状态。' },
      { name: '祸不单行', nameEn: 'Hex', type: 'Ghost', category: 'Special', power: 65, accuracy: 100, pp: 10, description: '降下灾祸。若对手已处于异常状态，威力会大幅增加。' },
      { name: '潜灵奇袭', nameEn: 'Phantom Force', type: 'Ghost', category: 'Physical', power: 90, accuracy: 100, pp: 10, description: '第一回合消失在异次元黑影中，第二回合现身并无视守住进行攻击。' },
      { name: '暗影球', nameEn: 'Shadow Ball', type: 'Ghost', category: 'Special', power: 80, accuracy: 100, pp: 15, description: '投掷一大团黑影进行攻击。有时会降低对手的特防。' }
    ],
    tutor: [
      { name: '暗影爪', nameEn: 'Shadow Claw', type: 'Ghost', category: 'Physical', power: 70, accuracy: 100, pp: 15, description: '用充满恶灵的影子锐利爪击。极易击中要害。' },
      { name: '奇异之光', nameEn: 'Confuse Ray', type: 'Ghost', category: 'Status', power: '-', accuracy: 100, pp: 10, description: '用诡异的光线欺骗对手，使其陷入不可名状的混乱状态。' }
    ],
    tmHm: [
      { name: '暗影球', nameEn: 'Shadow Ball', type: 'Ghost', category: 'Special', power: 80, accuracy: 100, pp: 15, description: '投掷一大团黑影进行攻击。有时会降低对手的特防。' },
      { name: '祸不单行', nameEn: 'Hex', type: 'Ghost', category: 'Special', power: 65, accuracy: 100, pp: 10, description: '降下灾祸。若对手已处于异常状态，威力会大幅增加。' }
    ]
  },
  Dragon: {
    levelUp: [
      { name: '龙之怒', nameEn: 'Dragon Rage', type: 'Dragon', category: 'Special', power: 40, accuracy: 100, pp: 10, description: '呼出霸道冲击波。必定能给予对手40点固定伤害。' },
      { name: '龙卷风', nameEn: 'Twister', type: 'Dragon', category: 'Special', power: 40, accuracy: 100, pp: 20, description: '引发龙卷卷走对手。有时会让对手畏缩。' },
      { name: '龙之波动', nameEn: 'Dragon Pulse', type: 'Dragon', category: 'Special', power: 85, accuracy: 100, pp: 10, description: '口中吐出龙状强力震动波冲击对手。' },
      { name: '龙之舞', nameEn: 'Dragon Dance', type: 'Dragon', category: 'Status', power: '-', accuracy: '-', pp: 20, description: '大跳神秘的龙之战舞。从而大幅提高自己的攻击和速度。' },
      { name: '逆鳞', nameEn: 'Outrage', type: 'Dragon', category: 'Physical', power: 120, accuracy: 100, pp: 10, description: '大闹2-3回合疯狂进行攻击。大闹结束后自己会陷入混乱状态。' }
    ],
    tutor: [
      { name: '龙之波动', nameEn: 'Dragon Pulse', type: 'Dragon', category: 'Special', power: 85, accuracy: 100, pp: 10, description: '口中吐出龙状强力震动波冲击对手。' },
      { name: '流星群', nameEn: 'Draco Meteor', type: 'Dragon', category: 'Special', power: 130, accuracy: 90, pp: 5, description: '从天空中召唤大量流星陨石砸向对手。使出后特攻大幅降低。' }
    ],
    tmHm: [
      { name: '龙之爪', nameEn: 'Dragon Claw', type: 'Dragon', category: 'Physical', power: 80, accuracy: 100, pp: 15, description: '用尖锐的巨爪切开对手进行物理劈砍攻击。' },
      { name: '龙之尾', nameEn: 'Dragon Tail', type: 'Dragon', category: 'Physical', power: 60, accuracy: 90, pp: 10, description: '用粗壮尾巴扫飞对手。可以将对手直接强制驱离战场。' }
    ]
  },
  Steel: {
    levelUp: [
      { name: '金属爪', nameEn: 'Metal Claw', type: 'Steel', category: 'Physical', power: 50, accuracy: 95, pp: 35, description: '用坚硬的钢爪切碎对手。有时会提高自己的攻击。' },
      { name: '铁壁', nameEn: 'Iron Defense', type: 'Steel', category: 'Status', power: '-', accuracy: '-', pp: 15, description: '硬化体表将肌肉和外骨骼化为钢铁。大幅度提升防御力。' },
      { name: '陀螺球', nameEn: 'Gyro Ball', type: 'Steel', category: 'Physical', power: '-', accuracy: 100, pp: 5, description: '高速旋转身体砸向对手。自己速度比对手越慢，威力就越大。' },
      { name: '加农光炮', nameEn: 'Flash Cannon', type: 'Steel', category: 'Special', power: 80, accuracy: 100, pp: 10, description: '汇聚高强度光能反射发射。有时会降低对手的特防。' },
      { name: '铁头', nameEn: 'Iron Head', type: 'Steel', category: 'Physical', power: 80, accuracy: 100, pp: 15, description: '用比钢铁还硬的头部砸向对手。有时会让对手畏缩。' }
    ],
    tutor: [
      { name: '铁头', nameEn: 'Iron Head', type: 'Steel', category: 'Physical', power: 80, accuracy: 100, pp: 15, description: '用比钢铁还硬的头部砸向对手。有时会让对手畏缩。' },
      { name: '铁壁', nameEn: 'Iron Defense', type: 'Steel', category: 'Status', power: '-', accuracy: '-', pp: 15, description: '硬化体表将肌肉和外骨骼化为钢铁。大幅度提升防御力。' }
    ],
    tmHm: [
      { name: '加农光炮', nameEn: 'Flash Cannon', type: 'Steel', category: 'Special', power: 80, accuracy: 100, pp: 10, description: '汇聚高强度光能反射发射。有时会降低对手的特防。' },
      { name: '陀螺球', nameEn: 'Gyro Ball', type: 'Steel', category: 'Physical', power: '-', accuracy: 100, pp: 5, description: '高速旋转身体砸向对手。自己速度比对手越慢，威力就越大。' }
    ]
  },
  Fairy: {
    levelUp: [
      { name: '妖精之风', nameEn: 'Fairy Wind', type: 'Fairy', category: 'Special', power: 40, accuracy: 100, pp: 30, description: '刮起粉红色的神奇妖精狂风，造成特殊伤害。' },
      { name: '撒娇', nameEn: 'Charm', type: 'Fairy', category: 'Status', power: '-', accuracy: 100, pp: 20, description: '向对手展现可爱的表情使其不忍下手。大幅降低其攻击。' },
      { name: '吸收吻', nameEn: 'Draining Kiss', type: 'Fairy', category: 'Special', power: 50, accuracy: 100, pp: 10, description: '给予深吻吸取体力。回复造成的伤害75%以上的生命。' },
      { name: '嬉闹', nameEn: 'Play Rough', type: 'Fairy', category: 'Physical', power: 90, accuracy: 90, pp: 10, description: '和对手戏耍玩耍中混杂攻击。有时会降低其攻击。' },
      { name: '月亮之力', nameEn: 'Moonblast', type: 'Fairy', category: 'Special', power: 95, accuracy: 100, pp: 15, description: '汇聚皎洁的圆月银光爆发。有时会降低对手的特攻。' }
    ],
    tutor: [
      { name: '治愈铃声', nameEn: 'Heal Bell', type: 'Fairy', category: 'Status', power: '-', accuracy: '-', pp: 5, description: '敲响优雅治愈的铃声。治愈我方全体异常状态。' },
      { name: '魔法闪耀', nameEn: 'Dazzling Gleam', type: 'Fairy', category: 'Special', power: 80, accuracy: 100, pp: 10, description: '释放强烈的强光闪耀。对周围对手造成大范围特殊伤害。' }
    ],
    tmHm: [
      { name: '魔法闪耀', nameEn: 'Dazzling Gleam', type: 'Fairy', category: 'Special', power: 80, accuracy: 100, pp: 10, description: '释放强烈的强光闪耀。对周围对手造成大范围特殊伤害。' },
      { name: '天使之吻', nameEn: 'Sweet Kiss', type: 'Fairy', category: 'Status', power: '-', accuracy: 75, pp: 10, description: '给予甜甜的可爱之吻。百分之百使对手陷入混乱状态。' }
    ]
  },
  Dark: {
    levelUp: [
      { name: '咬住', nameEn: 'Bite', type: 'Dark', category: 'Physical', power: 60, accuracy: 100, pp: 25, description: '用锋利的尖牙撕咬。有时会让对手陷入畏缩。' },
      { name: '挑衅', nameEn: 'Taunt', type: 'Dark', category: 'Status', power: '-', accuracy: 100, pp: 20, description: '激怒对手，使其在3回合内无法使出变化类招式。' },
      { name: '恶之波动', nameEn: 'Dark Pulse', type: 'Dark', category: 'Special', power: 80, accuracy: 100, pp: 15, description: '自内心深处释放出负面恶意气场。有时会让对手畏缩。' },
      { name: '突袭', nameEn: 'Sucker Punch', type: 'Dark', category: 'Physical', power: 70, accuracy: 100, pp: 5, description: '在对手打算攻击之前以极速偷袭。若对手不准备攻击则会失败。' },
      { name: '欺诈', nameEn: 'Foul Play', type: 'Dark', category: 'Physical', power: 95, accuracy: 100, pp: 15, description: '利用对手的高额攻击力来反向砸向其自身。越强则反噬越深。' }
    ],
    tutor: [
      { name: '恶之波动', nameEn: 'Dark Pulse', type: 'Dark', category: 'Special', power: 80, accuracy: 100, pp: 15, description: '自内心深处释放出负面恶意气场。有时会让对手畏缩。' },
      { name: '欺诈', nameEn: 'Foul Play', type: 'Dark', category: 'Physical', power: 95, accuracy: 100, pp: 15, description: '利用对手的高额攻击力来反向砸向其自身。越强则反噬越深。' }
    ],
    tmHm: [
      { name: '恶之波动', nameEn: 'Dark Pulse', type: 'Dark', category: 'Special', power: 80, accuracy: 100, pp: 15, description: '自内心深处释放出负面恶意气场。有时会让对手畏缩。' },
      { name: '大声咆哮', nameEn: 'Snarl', type: 'Dark', category: 'Special', power: 55, accuracy: 95, pp: 15, description: '大声吼叫发泄愤怒进行攻击。必定会降低对手的特攻。' }
    ]
  }
};

/**
 * Procedurally generates the complete move set for a specific Pokemon
 */
export function generateMovesForPokemon(poke: Pokemon): {
  levelUp: PokemonMove[];
  tutor: PokemonMove[];
  tmHm: PokemonMove[];
} {
  const levelUpMoves: PokemonMove[] = [];
  const tutorMoves: PokemonMove[] = [];
  const tmHmMoves: PokemonMove[] = [];

  // Get primary and secondary types
  const types = poke.types && poke.types.length > 0 ? poke.types : ['Normal'];
  const primaryType = types[0];
  const secondaryType = types[1] || 'Normal';

  // Level-up levels array to spread moves nicely
  const levels = [1, 5, 9, 13, 17, 21, 26, 32, 38, 44, 50, 56, 62];

  // Pick moves from primary and secondary types, filling up Normal if missing
  const primaryPool = MOVES_BY_TYPE[primaryType] || MOVES_BY_TYPE.Normal;
  const secondaryPool = MOVES_BY_TYPE[secondaryType] || MOVES_BY_TYPE.Normal;
  const normalPool = MOVES_BY_TYPE.Normal;

  // Combine levelUp templates
  const combinedLevelTemplates = [
    ...primaryPool.levelUp,
    ...(types[1] ? secondaryPool.levelUp : []),
    ...normalPool.levelUp
  ];

  // De-duplicate by name
  const seenNames = new Set<string>();
  let levelIdx = 0;

  combinedLevelTemplates.forEach(template => {
    if (!seenNames.has(template.name) && levelIdx < levels.length) {
      levelUpMoves.push({
        ...template,
        level: levels[levelIdx]
      });
      seenNames.add(template.name);
      levelIdx++;
    }
  });

  // Ensure at least 4 level-up moves exist
  if (levelUpMoves.length < 4) {
    normalPool.levelUp.forEach(m => {
      if (!seenNames.has(m.name) && levelIdx < levels.length) {
        levelUpMoves.push({ ...m, level: levels[levelIdx] });
        seenNames.add(m.name);
        levelIdx++;
      }
    });
  }

  // Sort Level-up moves by level
  levelUpMoves.sort((a, b) => (a.level || 1) - (b.level || 1));

  // Combine Tutor templates
  const combinedTutorTemplates = [
    ...primaryPool.tutor,
    ...(types[1] ? secondaryPool.tutor : []),
    ...normalPool.tutor
  ];

  combinedTutorTemplates.forEach(template => {
    if (!seenNames.has(template.name)) {
      tutorMoves.push(template as PokemonMove);
      seenNames.add(template.name);
    }
  });

  // Combine TM/HM templates
  const combinedTMHeTemplates = [
    ...primaryPool.tmHm,
    ...(types[1] ? secondaryPool.tmHm : []),
    ...normalPool.tmHm
  ];

  let tmIdx = 1;
  combinedTMHeTemplates.forEach(template => {
    if (!seenNames.has(template.name)) {
      const formattedTM = `TM${String(tmIdx).padStart(2, '0')}`;
      tmHmMoves.push({
        ...template,
        tmLabel: formattedTM
      });
      seenNames.add(template.name);
      tmIdx += 3; // Jump TM numbers (e.g., TM01, TM04, TM07...)
    }
  });

  const toZh = (m: PokemonMove): PokemonMove => ({
    ...m,
    category: m.category === 'Physical' ? '物理' : m.category === 'Special' ? '特殊' : m.category === 'Status' ? '变化' : m.category,
  });
  return {
    levelUp: levelUpMoves.map(toZh),
    tutor: tutorMoves.map(toZh),
    tmHm: tmHmMoves.map(toZh)
  };
}
