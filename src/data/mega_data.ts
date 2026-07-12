import { MegaEvolution } from '../types/pokemon';

export const MEGA_DATA_MAP: { [pokemonId: number]: MegaEvolution[] } = {
  3: [
    {
      id: 10033,
      name: '超级妙蛙花',
      nameEn: 'Mega Venusaur',
      types: ['Grass','Poison'],
      stats: {hp:80,attack:100,defense:123,spAtk:122,spDef:120,speed:80},
      height: 2.4,
      weight: 155.5,
      ability: '厚脂肪 (Thick Fat)',
      description: '注入了超级进化的能量，背上的花朵生长得更加巨大。由于腿部变得更加强壮，可以支撑沉重的躯体，能耐受极高的温度与寒冷。'
    }
  ],
  6: [
    {
      id: 10034,
      name: '超级喷火龙X',
      nameEn: 'Mega Charizard X',
      types: ['Fire','Dragon'],
      stats: {hp:78,attack:130,defense:111,spAtk:130,spDef:85,speed:100},
      height: 1.7,
      weight: 110.5,
      ability: '硬爪 (Tough Claws)',
      description: '超级进化后通体变为黑色，口中吐出冰冷耀眼的蓝色火焰。属性从火/飞行变为了火/龙，其物理攻击力得到了毁灭性的提升。'
    },
    {
      id: 10035,
      name: '超级喷火龙Y',
      nameEn: 'Mega Charizard Y',
      types: ['Fire','Flying'],
      stats: {hp:78,attack:104,defense:78,spAtk:159,spDef:115,speed:100},
      height: 1.7,
      weight: 100.5,
      ability: '日照 (Drought)',
      description: '超级进化后的形态。其尖锐的角与伸长的尾巴都流露出敏捷的特征，飞翔能力也大大超越了喷火龙，能瞬间升起耀眼的烈日。'
    }
  ],
  9: [
    {
      id: 10036,
      name: '超级水箭龟',
      nameEn: 'Mega Blastoise',
      types: ['Water'],
      stats: {hp:79,attack:103,defense:120,spAtk:135,spDef:115,speed:78},
      height: 1.6,
      weight: 101.1,
      ability: '超级发射器 (Mega Launcher)',
      description: '背上的两门大炮融合成了一门巨大的主炮，双臂也各增加了一门小炮。射程极远，其喷射出的水流甚至能贯穿坚硬的钢板。'
    }
  ],
  26: [
    {
      id: 10304,
      name: '超级雷丘X',
      nameEn: 'Mega Raichu X',
      types: ['Electric'],
      stats: {hp:60,attack:135,defense:95,spAtk:90,spDef:95,speed:110},
      height: 1.2,
      weight: 38,
      ability: '电气制造者 (Electric Surge)',
      description: '超级进化形态的超级雷丘X。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    },
    {
      id: 10305,
      name: '超级雷丘Y',
      nameEn: 'Mega Raichu Y',
      types: ['Electric'],
      stats: {hp:60,attack:100,defense:55,spAtk:160,spDef:80,speed:130},
      height: 1,
      weight: 26,
      ability: '无防守 (No Guard)',
      description: '超级进化形态的超级雷丘Y。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  36: [
    {
      id: 10278,
      name: '超级皮可西',
      nameEn: 'Mega Clefable',
      types: ['Fairy','Flying'],
      stats: {hp:95,attack:80,defense:93,spAtk:135,spDef:110,speed:70},
      height: 1.7,
      weight: 42.3,
      ability: '魔法镜 (Magic Bounce)',
      description: '超级进化形态的超级皮可西。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  65: [
    {
      id: 10037,
      name: '超级胡地',
      nameEn: 'Mega Alakazam',
      types: ['Psychic'],
      stats: {hp:55,attack:50,defense:65,spAtk:175,spDef:105,speed:150},
      height: 1.2,
      weight: 48,
      ability: '复制 (Trace)',
      description: '所有的力量都转化为超能力，手中的勺子增加到了五把。红色的额骨隐藏着无穷的脑力，可以用一瞬间的闪念洞察对手的一切战术。'
    }
  ],
  71: [
    {
      id: 10279,
      name: '超级大食花',
      nameEn: 'Mega Victreebel',
      types: ['Grass','Poison'],
      stats: {hp:80,attack:125,defense:85,spAtk:135,spDef:95,speed:70},
      height: 4.5,
      weight: 125.5,
      ability: '内脏出击 (Innards Out)',
      description: '超级进化形态的超级大食花。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  94: [
    {
      id: 10038,
      name: '超级耿鬼',
      nameEn: 'Mega Gengar',
      types: ['Ghost','Poison'],
      stats: {hp:60,attack:65,defense:80,spAtk:170,spDef:95,speed:130},
      height: 1.4,
      weight: 40.5,
      ability: '踩影 (Shadow Tag)',
      description: '下半身隐藏在异次元中，额头上出现了能够看穿一切的第三只眼。凡是和它对视的影子都会被牢牢锁死，永远无法从噩梦中逃脱。'
    }
  ],
  121: [
    {
      id: 10280,
      name: '超级宝石海星',
      nameEn: 'Mega Starmie',
      types: ['Water','Psychic'],
      stats: {hp:60,attack:100,defense:105,spAtk:130,spDef:105,speed:120},
      height: 2.3,
      weight: 80,
      ability: '大力士 (Huge Power)',
      description: '超级进化形态的超级宝石海星。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  130: [
    {
      id: 10041,
      name: '超级暴鲤龙',
      nameEn: 'Mega Gyarados',
      types: ['Water','Dark'],
      stats: {hp:95,attack:155,defense:109,spAtk:70,spDef:130,speed:81},
      height: 6.5,
      weight: 305,
      ability: '破格 (Mold Breaker)',
      description: '超级进化让它暴虐的本能完全觉醒，属性变成了水和恶。其坚硬的身体能够劈开狂风暴雨和汹涌海浪，甚至能制造切断大陆的巨大漩涡。'
    }
  ],
  142: [
    {
      id: 10042,
      name: '超级化石翼龙',
      nameEn: 'Mega Aerodactyl',
      types: ['Rock','Flying'],
      stats: {hp:80,attack:135,defense:85,spAtk:70,spDef:95,speed:150},
      height: 2.1,
      weight: 79,
      ability: '硬爪 (Tough Claws)',
      description: '超级进化使其身体的一部分石化，长出了黑色锯齿状的尖刺。由于超进化能量的刺激，它变得比平时更加暴躁，这被认为是它原本的真面目。'
    }
  ],
  149: [
    {
      id: 10281,
      name: '超级快龙',
      nameEn: 'Mega Dragonite',
      types: ['Dragon','Flying'],
      stats: {hp:91,attack:124,defense:115,spAtk:145,spDef:125,speed:100},
      height: 2.2,
      weight: 290,
      ability: '多重鳞片 (Multiscale)',
      description: '超级进化形态的超级快龙。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  150: [
    {
      id: 10043,
      name: '超级超梦X',
      nameEn: 'Mega Mewtwo X',
      types: ['Psychic','Fighting'],
      stats: {hp:106,attack:190,defense:100,spAtk:154,spDef:100,speed:130},
      height: 2.3,
      weight: 127,
      ability: '不屈之心 (Steadfast)',
      description: '身体由于极度的愤怒和力量膨胀而变得肌肉发达，获得了强大的物理攻击力与格斗属性。其双腿一蹬便能跨越千山万水。'
    },
    {
      id: 10044,
      name: '超级超梦Y',
      nameEn: 'Mega Mewtwo Y',
      types: ['Psychic'],
      stats: {hp:106,attack:150,defense:70,spAtk:194,spDef:120,speed:140},
      height: 1.5,
      weight: 33,
      ability: '不眠 (Insomnia)',
      description: '身体变得娇小，但脑部和神经极其发达。不仅可以用意念折叠空间，仅凭一闪之念就能在无形中粉碎巨大的岩石与高耸的摩天大楼。'
    }
  ],
  154: [
    {
      id: 10282,
      name: '超级大竺葵',
      nameEn: 'Mega Meganium',
      types: ['Grass','Fairy'],
      stats: {hp:80,attack:92,defense:115,spAtk:143,spDef:115,speed:80},
      height: 2.4,
      weight: 201,
      ability: '烈阳耀世 (Mega Sol)',
      description: '超级进化形态的超级大竺葵。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  160: [
    {
      id: 10283,
      name: '超级大力鳄',
      nameEn: 'Mega Feraligatr',
      types: ['Water','Dragon'],
      stats: {hp:85,attack:160,defense:125,spAtk:89,spDef:93,speed:78},
      height: 2.3,
      weight: 108.8,
      ability: '龙化 (Dragonize)',
      description: '超级进化形态的超级大力鳄。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  181: [
    {
      id: 10045,
      name: '超级电龙',
      nameEn: 'Mega Ampharos',
      types: ['Electric','Dragon'],
      stats: {hp:90,attack:95,defense:105,spAtk:165,spDef:110,speed:45},
      height: 1.4,
      weight: 61.5,
      ability: '破格 (Mold Breaker)',
      description: '超级进化让它原本退化的龙族基因觉醒，长出了美丽而浓密的白色长发，毛发中蕴含着极其高纯度的电能。'
    }
  ],
  212: [
    {
      id: 10046,
      name: '超级巨钳螳螂',
      nameEn: 'Mega Scizor',
      types: ['Bug','Steel'],
      stats: {hp:70,attack:150,defense:140,spAtk:65,spDef:100,speed:75},
      height: 2,
      weight: 125,
      ability: '技术高手 (Technician)',
      description: '双螯巨大化并带有尖刺，钳口甚至能将最坚硬的钻石甲壳撕成粉碎。由于外壳过热，它需要不断地开合钳子来散热。'
    }
  ],
  214: [
    {
      id: 10047,
      name: '超级赫拉克罗斯',
      nameEn: 'Mega Heracross',
      types: ['Bug','Fighting'],
      stats: {hp:80,attack:185,defense:115,spAtk:40,spDef:105,speed:75},
      height: 1.7,
      weight: 92.5,
      ability: '连续攻击 (Skill Link)',
      description: '超级进化令它的肌肉极其发达，能够发挥出足以掀翻摩天大楼的蛮力。虽然速度有所降低，但其爆发力冠绝群雄。'
    }
  ],
  227: [
    {
      id: 10284,
      name: '超级盔甲鸟',
      nameEn: 'Mega Skarmory',
      types: ['Steel','Flying'],
      stats: {hp:65,attack:140,defense:110,spAtk:40,spDef:100,speed:110},
      height: 1.7,
      weight: 40.4,
      ability: '坚毅 (Stalwart)',
      description: '超级进化形态的超级盔甲鸟。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  248: [
    {
      id: 10049,
      name: '超级班基拉斯',
      nameEn: 'Mega Tyranitar',
      types: ['Rock','Dark'],
      stats: {hp:100,attack:164,defense:150,spAtk:95,spDef:120,speed:71},
      height: 2.5,
      weight: 255,
      ability: '扬沙 (Sand Stream)',
      description: '满溢的超进化能量在其胸部和背部裂开，露出猩红色的发光核心。其攻击和防御都达到了极致，会无情地粉碎一切挡路的对手。'
    }
  ],
  254: [
    {
      id: 10065,
      name: '超级蜥蜴王',
      nameEn: 'Mega Sceptile',
      types: ['Grass','Dragon'],
      stats: {hp:70,attack:110,defense:75,spAtk:145,spDef:85,speed:145},
      height: 1.9,
      weight: 55.2,
      ability: '避雷针 (Lightning Rod)',
      description: '超级进化令它长出了带有尖刺的强韧巨尾，属性也变成了草与龙。它能够切断尾巴的一部分，像导弹一样将其发射出去击中目标。'
    }
  ],
  257: [
    {
      id: 10050,
      name: '超级火焰鸡',
      nameEn: 'Mega Blaziken',
      types: ['Fire','Fighting'],
      stats: {hp:80,attack:160,defense:80,spAtk:130,spDef:80,speed:100},
      height: 1.9,
      weight: 52,
      ability: '加速 (Speed Boost)',
      description: '手腕上喷射出的火焰变得更加炽热。随着战斗时间越拖越长，它的速度和爆发力还会永无止境地继续提升。'
    }
  ],
  260: [
    {
      id: 10064,
      name: '超级巨沼怪',
      nameEn: 'Mega Swampert',
      types: ['Water','Ground'],
      stats: {hp:100,attack:150,defense:110,spAtk:85,spDef:110,speed:70},
      height: 1.9,
      weight: 102,
      ability: '悠游自如 (Swift Swim)',
      description: '上半身的肌肉获得了极其惊人的成长。不仅能在水中以绝伦的速度穿梭，在陆地上的一击也足以将一艘巨轮砸成两半。'
    }
  ],
  282: [
    {
      id: 10051,
      name: '超级沙奈朵',
      nameEn: 'Mega Gardevoir',
      types: ['Psychic','Fairy'],
      stats: {hp:68,attack:85,defense:65,spAtk:165,spDef:135,speed:100},
      height: 1.6,
      weight: 48.4,
      ability: '妖精皮肤 (Pixilate)',
      description: '身上纯白色的裙摆绽放开来，显得极度神圣高雅。它能通过全身的超能力对空气进行折叠，从而制造出吞噬对手的迷你黑洞。'
    }
  ],
  302: [
    {
      id: 10066,
      name: '超级勾魂眼',
      nameEn: 'Mega Sableye',
      types: ['Dark','Ghost'],
      stats: {hp:50,attack:85,defense:125,spAtk:85,spDef:115,speed:20},
      height: 0.5,
      weight: 161.0,
      ability: '魔法镜 (Magic Bounce)',
      description: '超级进化后的勾魂眼。体内的超级能量全都集中到了胸口的红宝石上。那颗红宝石膨胀开来剥离了身体，变成了一面巨大无比、能反弹一切异常招式的宝石盾牌。'
    }
  ],
  303: [
    {
      id: 10052,
      name: '超级大嘴娃',
      nameEn: 'Mega Mawile',
      types: ['Steel','Fairy'],
      stats: {hp:50,attack:105,defense:125,spAtk:55,spDef:95,speed:50},
      height: 1,
      weight: 23.5,
      ability: '大力士 (Huge Power)',
      description: '脑后的两对钢颚会疯狂地蠕动。这对大颚拥有着大力士一般的咬合力量，能在一瞬间咬碎最坚固的合金装甲。'
    }
  ],
  306: [
    {
      id: 10053,
      name: '超级波士可多拉',
      nameEn: 'Mega Aggron',
      types: ['Steel'],
      stats: {hp:70,attack:140,defense:230,spAtk:60,spDef:80,speed:50},
      height: 2.2,
      weight: 395,
      ability: '过滤 (Filter)',
      description: '由于超级进化的强烈刺激，它舍弃了原本的岩石属性，变为了纯正的钢属性。其无懈可击的外壳能承受任何形式的超级重击。'
    }
  ],
  358: [
    {
      id: 10306,
      name: '超级风铃铃',
      nameEn: 'Mega Chimecho',
      types: ['Psychic','Steel'],
      stats: {hp:75,attack:50,defense:110,spAtk:135,spDef:120,speed:65},
      height: 1.2,
      weight: 8,
      ability: '漂浮 (Levitate)',
      description: '超级进化形态的超级风铃铃。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  359: [
    {
      id: 10307,
      name: '超级阿勃梭鲁Z',
      nameEn: 'Mega Absol Z',
      types: ['Dark','Ghost'],
      stats: {hp:65,attack:154,defense:60,spAtk:75,spDef:60,speed:151},
      height: 1.2,
      weight: 49,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级阿勃梭鲁Z。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    },
    {
      id: 10057,
      name: '超级阿勃梭鲁',
      nameEn: 'Mega Absol',
      types: ['Dark'],
      stats: {hp:65,attack:150,defense:60,spAtk:115,spDef:60,speed:115},
      height: 1.2,
      weight: 49,
      ability: '魔法镜 (Magic Bounce)',
      description: '超级进化形态的超级阿勃梭鲁。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  362: [
    {
      id: 10074,
      name: '超级冰鬼护',
      nameEn: 'Mega Glalie',
      types: ['Ice'],
      stats: {hp:80,attack:120,defense:80,spAtk:120,spDef:80,speed:100},
      height: 2.1,
      weight: 350.2,
      ability: '冰冻皮肤 (Refrigerate)',
      description: '超级进化时的庞大能量使它的嘴巴开裂，下颚脱臼，因此无法合拢嘴巴。它会从张大的口中喷出极度严寒的暴风雪，将敌人瞬间冻结。'
    }
  ],
  373: [
    {
      id: 10089,
      name: '超级暴飞龙',
      nameEn: 'Mega Salamence',
      types: ['Dragon','Flying'],
      stats: {hp:95,attack:145,defense:130,spAtk:120,spDef:90,speed:120},
      height: 1.8,
      weight: 112.6,
      ability: '飞行皮肤 (Aerilate)',
      description: '双翼融合成了一个新月型的巨大翅膀。其极快的飞翔速度和暴烈无比的性格，让它被称为“血红新月”。'
    }
  ],
  376: [
    {
      id: 10076,
      name: '超级巨金怪',
      nameEn: 'Mega Metagross',
      types: ['Steel','Psychic'],
      stats: {hp:80,attack:145,defense:150,spAtk:105,spDef:110,speed:110},
      height: 2.5,
      weight: 942.9,
      ability: '硬爪 (Tough Claws)',
      description: '四个大脑由于超进化能量而融合为一个极度冷静的超级智脑，智商超越人类。它能在一微秒内计算出无数种必胜的攻防策略。'
    }
  ],
  384: [
    {
      id: 10079,
      name: '超级烈空坐',
      nameEn: 'Mega Rayquaza',
      types: ['Dragon','Flying'],
      stats: {hp:105,attack:180,defense:100,spAtk:180,spDef:100,speed:115},
      height: 10.8,
      weight: 392,
      ability: '德尔塔气流 (Delta Stream)',
      description: '从臭氧层飞临的古老神明。超级进化让它浑身散发着金色的神圣丝带，能以呼风唤雨的伟力平息盖欧卡和固拉多的旷世决战。'
    }
  ],
  398: [
    {
      id: 10308,
      name: '超级姆克鹰',
      nameEn: 'Mega Staraptor',
      types: ['Fighting','Flying'],
      stats: {hp:85,attack:140,defense:100,spAtk:60,spDef:90,speed:110},
      height: 1.9,
      weight: 50,
      ability: '唱反调 (Contrary)',
      description: '超级进化形态的超级姆克鹰。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  445: [
    {
      id: 10058,
      name: '超级烈咬陆鲨',
      nameEn: 'Mega Garchomp',
      types: ['Dragon','Ground'],
      stats: {hp:108,attack:170,defense:115,spAtk:120,spDef:95,speed:92},
      height: 2.1,
      weight: 105,
      ability: '沙之力 (Sand Force)',
      description: '超级进化过剩的能量令其双臂的镰刀完全融化为了可怕的红色巨刃。它的性格极其嗜血凶狠，会在漫天风沙中将对手撕成碎片。'
    },
    {
      id: 10309,
      name: '超级烈咬陆鲨Z',
      nameEn: 'Mega Garchomp Z',
      types: ['Dragon'],
      stats: {hp:108,attack:130,defense:85,spAtk:141,spDef:85,speed:151},
      height: 1.9,
      weight: 99,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级烈咬陆鲨Z。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  448: [
    {
      id: 10059,
      name: '超级路卡利欧',
      nameEn: 'Mega Lucario',
      types: ['Fighting','Steel'],
      stats: {hp:70,attack:145,defense:88,spAtk:140,spDef:70,speed:112},
      height: 1.3,
      weight: 57.5,
      ability: '适应力 (Adaptability)',
      description: '由于全身流溢的波导能量，它的毛发和四肢都染上了荣耀的战纹。可以用心眼感知百里之外的生物，战意狂飙，永不退缩。'
    },
    {
      id: 10310,
      name: '超级路卡利欧Z',
      nameEn: 'Mega Lucario Z',
      types: ['Fighting','Steel'],
      stats: {hp:70,attack:100,defense:70,spAtk:164,spDef:70,speed:151},
      height: 1.3,
      weight: 49.4,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级路卡利欧Z。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  478: [
    {
      id: 10285,
      name: '超级雪妖女',
      nameEn: 'Mega Froslass',
      types: ['Ice','Ghost'],
      stats: {hp:70,attack:80,defense:70,spAtk:140,spDef:100,speed:120},
      height: 2.6,
      weight: 29.6,
      ability: '降雪 (Snow Warning)',
      description: '超级进化形态的超级雪妖女。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  485: [
    {
      id: 10311,
      name: '超级席多蓝恩',
      nameEn: 'Mega Heatran',
      types: ['Fire','Steel'],
      stats: {hp:91,attack:120,defense:106,spAtk:175,spDef:141,speed:67},
      height: 2.8,
      weight: 570,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级席多蓝恩。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  491: [
    {
      id: 10312,
      name: '超级达克莱伊',
      nameEn: 'Mega Darkrai',
      types: ['Dark'],
      stats: {hp:70,attack:120,defense:130,spAtk:165,spDef:130,speed:85},
      height: 3,
      weight: 240,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级达克莱伊。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  500: [
    {
      id: 10286,
      name: '超级炎武王',
      nameEn: 'Mega Emboar',
      types: ['Fire','Fighting'],
      stats: {hp:110,attack:148,defense:75,spAtk:110,spDef:110,speed:75},
      height: 1.8,
      weight: 180.3,
      ability: '破格 (Mold Breaker)',
      description: '超级进化形态的超级炎武王。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  530: [
    {
      id: 10287,
      name: '超级龙头地鼠',
      nameEn: 'Mega Excadrill',
      types: ['Ground','Steel'],
      stats: {hp:110,attack:165,defense:100,spAtk:65,spDef:65,speed:103},
      height: 0.9,
      weight: 60,
      ability: '穿刺钻 (Piercing Drill)',
      description: '超级进化形态的超级龙头地鼠。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  545: [
    {
      id: 10288,
      name: '超级蜈蚣王',
      nameEn: 'Mega Scolipede',
      types: ['Bug','Poison'],
      stats: {hp:60,attack:140,defense:149,spAtk:75,spDef:99,speed:62},
      height: 3.2,
      weight: 230.5,
      ability: '硬壳盔甲 (Shell Armor)',
      description: '超级进化形态的超级蜈蚣王。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  560: [
    {
      id: 10289,
      name: '超级头巾混混',
      nameEn: 'Mega Scrafty',
      types: ['Dark','Fighting'],
      stats: {hp:65,attack:130,defense:135,spAtk:55,spDef:135,speed:68},
      height: 1.1,
      weight: 31,
      ability: '威吓 (Intimidate)',
      description: '超级进化形态的超级头巾混混。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  604: [
    {
      id: 10290,
      name: '超级麻麻鳗鱼王',
      nameEn: 'Mega Eelektross',
      types: ['Electric'],
      stats: {hp:85,attack:145,defense:80,spAtk:135,spDef:90,speed:80},
      height: 3,
      weight: 180,
      ability: '麻麻升华 (Eelevate)',
      description: '超级进化形态的超级麻麻鳗鱼王。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  609: [
    {
      id: 10291,
      name: '超级水晶灯火灵',
      nameEn: 'Mega Chandelure',
      types: ['Ghost','Fire'],
      stats: {hp:60,attack:75,defense:110,spAtk:175,spDef:110,speed:90},
      height: 2.5,
      weight: 69.6,
      ability: '穿透 (Infiltrator)',
      description: '超级进化形态的超级水晶灯火灵。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  623: [
    {
      id: 10313,
      name: '超级泥偶巨人',
      nameEn: 'Mega Golurk',
      types: ['Ground','Ghost'],
      stats: {hp:89,attack:159,defense:105,spAtk:70,spDef:105,speed:55},
      height: 4,
      weight: 330,
      ability: '无形拳 (Unseen Fist)',
      description: '超级进化形态的超级泥偶巨人。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  652: [
    {
      id: 10292,
      name: '超级布里卡隆',
      nameEn: 'Mega Chesnaught',
      types: ['Grass','Fighting'],
      stats: {hp:88,attack:137,defense:172,spAtk:74,spDef:115,speed:44},
      height: 1.6,
      weight: 90,
      ability: '防弹 (Bulletproof)',
      description: '超级进化形态的超级布里卡隆。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  655: [
    {
      id: 10293,
      name: '超级妖火红狐',
      nameEn: 'Mega Delphox',
      types: ['Fire','Psychic'],
      stats: {hp:75,attack:69,defense:72,spAtk:159,spDef:125,speed:134},
      height: 1.5,
      weight: 39,
      ability: '漂浮 (Levitate)',
      description: '超级进化形态的超级妖火红狐。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  658: [
    {
      id: 10294,
      name: '超级甲贺忍蛙',
      nameEn: 'Mega Greninja',
      types: ['Water','Dark'],
      stats: {hp:72,attack:125,defense:77,spAtk:133,spDef:81,speed:142},
      height: 1.5,
      weight: 40,
      ability: '变幻自如 (Protean)',
      description: '超级进化形态的超级甲贺忍蛙。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  668: [
    {
      id: 10295,
      name: '超级火炎狮',
      nameEn: 'Mega Pyroar',
      types: ['Fire','Normal'],
      stats: {hp:86,attack:88,defense:92,spAtk:129,spDef:86,speed:126},
      height: 1.5,
      weight: 93.3,
      ability: '火炎鬃毛 (Fire Mane)',
      description: '超级进化形态的超级火炎狮。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  670: [
    {
      id: 10296,
      name: '超级花叶蒂',
      nameEn: 'Mega Floette',
      types: ['Fairy'],
      stats: {hp:74,attack:85,defense:87,spAtk:155,spDef:148,speed:102},
      height: 0.2,
      weight: 100.8,
      ability: '妖精气场 (Fairy Aura)',
      description: '超级进化形态的超级花叶蒂。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  678: [
    {
      id: 10314,
      name: '超级超能妙喵(公)',
      nameEn: 'Mega Meowstic (Male)',
      types: ['Psychic'],
      stats: {hp:74,attack:48,defense:76,spAtk:143,spDef:101,speed:124},
      height: 0.8,
      weight: 10.1,
      ability: '复制 (Trace)',
      description: '超级进化形态的超级超能妙喵(公)。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    },
    {
      id: 10326,
      name: '超级超能妙喵(母)',
      nameEn: 'Mega Meowstic (Female)',
      types: ['Psychic'],
      stats: {hp:74,attack:48,defense:76,spAtk:143,spDef:101,speed:124},
      height: 0.8,
      weight: 10.1,
      ability: '唱反调 (Contrary)',
      description: '超级进化形态的超级超能妙喵(母)。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  687: [
    {
      id: 10297,
      name: '超级乌贼王',
      nameEn: 'Mega Malamar',
      types: ['Dark','Psychic'],
      stats: {hp:86,attack:102,defense:88,spAtk:98,spDef:120,speed:88},
      height: 2.9,
      weight: 69.8,
      ability: '唱反调 (Contrary)',
      description: '超级进化形态的超级乌贼王。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  689: [
    {
      id: 10298,
      name: '超级龟足巨铠',
      nameEn: 'Mega Barbaracle',
      types: ['Rock','Fighting'],
      stats: {hp:72,attack:140,defense:130,spAtk:64,spDef:106,speed:88},
      height: 2.2,
      weight: 100,
      ability: '硬爪 (Tough Claws)',
      description: '超级进化形态的超级龟足巨铠。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  691: [
    {
      id: 10299,
      name: '超级毒藻龙',
      nameEn: 'Mega Dragalge',
      types: ['Poison','Dragon'],
      stats: {hp:65,attack:85,defense:105,spAtk:132,spDef:163,speed:44},
      height: 2.1,
      weight: 100.3,
      ability: '再生力 (Regenerator)',
      description: '超级进化形态的超级毒藻龙。注入了庞大的超进化能量，使其各项能力都得到了前前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  701: [
    {
      id: 10300,
      name: '超级摔角鹰人',
      nameEn: 'Mega Hawlucha',
      types: ['Fighting','Flying'],
      stats: {hp:78,attack:137,defense:100,spAtk:74,spDef:93,speed:118},
      height: 1,
      weight: 25,
      ability: '无防守 (No Guard)',
      description: '超级进化形态的超级摔角鹰人。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  718: [
    {
      id: 10116,
      name: '基格尔德-细胞',
      nameEn: 'Zygarde Cell',
      types: ['Dragon','Ground'],
      stats: {hp:5,attack:5,defense:5,spAtk:5,spDef:5,speed:5},
      height: 0.2,
      weight: 0.1,
      ability: '气场破坏 (Aura Break)',
      description: '构成基格尔德身体的零散细胞，遍布在世界各地。没有自我意识或思维，在核心的集结指令下能够汇聚变形。'
    },
    {
      id: 10115,
      name: '基格尔德-核心',
      nameEn: 'Zygarde Core',
      types: ['Dragon','Ground'],
      stats: {hp:20,attack:10,defense:10,spAtk:10,spDef:10,speed:30},
      height: 0.2,
      weight: 0.1,
      ability: '气场破坏 (Aura Break)',
      description: '基格尔德大脑一样的存在，仅有极少数。拥有自我意识和思维，可通过心灵感应指挥散落在世界各地的细胞，是融合的核心。'
    },
    {
      id: 10118,
      name: '基格尔德-10%形态',
      nameEn: 'Zygarde 10% Forme',
      types: ['Dragon','Ground'],
      stats: {hp:54,attack:100,defense:71,spAtk:61,spDef:85,speed:115},
      height: 1.2,
      weight: 33.5,
      ability: '群聚变形 (Power Construct)',
      description: '基格尔德细胞聚集了10%后所形成的犬型形态。能以超过100公里的时速在大地上奔驰，并用锐利的犬齿压制敌人。'
    },
    {
      id: 10120,
      name: '基格尔德-完全体形态',
      nameEn: 'Zygarde Complete Forme',
      types: ['Dragon','Ground'],
      stats: {hp:216,attack:100,defense:121,spAtk:91,spDef:125,speed:85},
      height: 4.5,
      weight: 610,
      ability: '群聚变形 (Power Construct)',
      description: '基格尔德的完全体（100%）形态。当它判断生态系统发生巨变、仅靠50%形态无法应对危机时，会吸纳散落在世界各地的全部细胞，展现出压倒性的生命力与战斗力。'
    },
    {
      id: 10301,
      name: '超级基格尔德',
      nameEn: 'Zygarde Mega',
      types: ['Dragon','Ground'],
      stats: {hp:216,attack:70,defense:91,spAtk:216,spDef:85,speed:100},
      height: 5,
      weight: 650,
      ability: '群聚变形 (Power Construct)',
      description: '基格尔德超越极限的超级进化形态。体内汇聚了浩瀚的生态能量，散发出璀璨夺目的绿色光辉，展现出制约一切破坏之力的神圣姿态。'
    }
  ],
  719: [
    {
      id: 10075,
      name: '超级蒂安希',
      nameEn: 'Mega Diancie',
      types: ['Rock','Fairy'],
      stats: {hp:50,attack:160,defense:110,spAtk:160,spDef:110,speed:110},
      height: 1.1,
      weight: 27.8,
      ability: '魔法镜 (Magic Bounce)',
      description: '被称为“皇家粉钻”的终极美丽存在。超级进化将它下半身的坚硬岩石全部变为了世界上最纯净闪耀的粉色巨型钻石。'
    }
  ],
  740: [
    {
      id: 10315,
      name: '超级好胜毛蟹',
      nameEn: 'Mega Crabominable',
      types: ['Fighting','Ice'],
      stats: {hp:97,attack:157,defense:122,spAtk:62,spDef:107,speed:33},
      height: 2.6,
      weight: 252.8,
      ability: '铁拳 (Iron Fist)',
      description: '超级进化形态的超级好胜毛蟹。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  768: [
    {
      id: 10316,
      name: '超级具甲武者',
      nameEn: 'Mega Golisopod',
      types: ['Bug','Steel'],
      stats: {hp:75,attack:150,defense:175,spAtk:70,spDef:120,speed:40},
      height: 2.3,
      weight: 148,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级具甲武者。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  780: [
    {
      id: 10302,
      name: '超级老翁龙',
      nameEn: 'Mega Drampa',
      types: ['Normal','Dragon'],
      stats: {hp:78,attack:85,defense:110,spAtk:160,spDef:116,speed:36},
      height: 3,
      weight: 240.5,
      ability: '怒火冲天 (Berserk)',
      description: '超级进化形态的超级老翁龙。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  800: [
    {
      id: 10155,
      name: '奈克洛兹玛 (黄昏之鬃)',
      nameEn: 'Necrozma (Dusk Mane)',
      types: ['Psychic','Steel'],
      stats: {hp:97,attack:157,defense:127,spAtk:113,spDef:109,speed:77},
      height: 3.8,
      weight: 460.0,
      ability: '棱镜装甲 (Prism Armor)',
      description: '奈克洛兹玛控制了索尔迦雷欧并将其吞噬后的形态。会剧烈地喷射出附着在双臂及背部的黑体能量，其物理破坏力量极其庞大，是日食的象征。'
    },
    {
      id: 10156,
      name: '奈克洛兹玛 (拂晓之翼)',
      nameEn: 'Necrozma (Dawn Wings)',
      types: ['Psychic','Ghost'],
      stats: {hp:97,attack:113,defense:109,spAtk:157,spDef:127,speed:77},
      height: 4.2,
      weight: 350.0,
      ability: '棱镜装甲 (Prism Armor)',
      description: '奈克洛兹玛控制了露奈雅拉并将其吞噬后的形态。背部的黑体羽翼能够射出无限寂灭的黑光。全身散发着冰冷孤傲的邪恶气质，是月食的象征。'
    },
    {
      id: 10157,
      name: '究极奈克洛兹玛',
      nameEn: 'Ultra Necrozma',
      types: ['Psychic','Dragon'],
      stats: {hp:97,attack:167,defense:97,spAtk:167,spDef:97,speed:129},
      height: 7.5,
      weight: 230.0,
      ability: '脑核之力 (Neuroforce)',
      description: '奈克洛兹玛在吸收了庞大的光之能量后，解放了其最真实的本源之姿。全身上下释放着耀眼夺目的极光，甚至能将周围的一切物质在微秒内融化，力量凌驾于一切神明。'
    }
  ],
  801: [
    {
      id: 10317,
      name: '超级玛机雅娜',
      nameEn: 'Mega Magearna',
      types: ['Steel','Fairy'],
      stats: {hp:80,attack:125,defense:115,spAtk:170,spDef:115,speed:95},
      height: 1.3,
      weight: 248.1,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级玛机雅娜。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    },
    {
      id: 10318,
      name: '超级玛机雅娜(原始)',
      nameEn: 'Mega Magearna (Original)',
      types: ['Steel','Fairy'],
      stats: {hp:80,attack:125,defense:115,spAtk:170,spDef:115,speed:95},
      height: 1.3,
      weight: 248.1,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级玛机雅娜(原始)。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  807: [
    {
      id: 10319,
      name: '超级捷拉奥拉',
      nameEn: 'Mega Zeraora',
      types: ['Electric'],
      stats: {hp:88,attack:157,defense:75,spAtk:147,spDef:80,speed:153},
      height: 1.5,
      weight: 44.5,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级捷拉奥拉。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  870: [
    {
      id: 10303,
      name: '超级列阵兵',
      nameEn: 'Mega Falinks',
      types: ['Fighting'],
      stats: {hp:65,attack:135,defense:135,spAtk:70,spDef:65,speed:100},
      height: 1.6,
      weight: 99,
      ability: '不服输 (Defiant)',
      description: '超级进化形态的超级列阵兵。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  952: [
    {
      id: 10320,
      name: '超级狠辣椒',
      nameEn: 'Mega Scovillain',
      types: ['Grass','Fire'],
      stats: {hp:65,attack:138,defense:85,spAtk:138,spDef:85,speed:75},
      height: 1.2,
      weight: 22,
      ability: '辛辣喷雾 (Spicy Spray)',
      description: '超级进化形态的超级狠辣椒。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  970: [
    {
      id: 10321,
      name: '超级晶光花',
      nameEn: 'Mega Glimmora',
      types: ['Rock','Poison'],
      stats: {hp:83,attack:90,defense:105,spAtk:150,spDef:96,speed:101},
      height: 2.8,
      weight: 77,
      ability: '适应力 (Adaptability)',
      description: '超级进化形态的超级晶光花。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  978: [
    {
      id: 10322,
      name: '超级米立龙(弯曲)',
      nameEn: 'Mega Tatsugiri (Curly)',
      types: ['Dragon','Water'],
      stats: {hp:68,attack:65,defense:90,spAtk:135,spDef:125,speed:92},
      height: 0.6,
      weight: 24,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级米立龙(弯曲)。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    },
    {
      id: 10323,
      name: '超级米立龙(下垂)',
      nameEn: 'Mega Tatsugiri (Droopy)',
      types: ['Dragon','Water'],
      stats: {hp:68,attack:65,defense:90,spAtk:135,spDef:125,speed:92},
      height: 0.6,
      weight: 24,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级米立龙(下垂)。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    },
    {
      id: 10324,
      name: '超级米立龙(伸长)',
      nameEn: 'Mega Tatsugiri (Stretchy)',
      types: ['Dragon','Water'],
      stats: {hp:68,attack:65,defense:90,spAtk:135,spDef:125,speed:92},
      height: 0.6,
      weight: 24,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级米立龙(伸长)。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  998: [
    {
      id: 10325,
      name: '超级戟脊龙',
      nameEn: 'Mega Baxcalibur',
      types: ['Dragon','Ice'],
      stats: {hp:115,attack:175,defense:117,spAtk:105,spDef:101,speed:87},
      height: 2.1,
      weight: 315,
      ability: '压迫感 (Pressure)',
      description: '超级进化形态的超级戟脊龙。注入了庞大的超进化能量，使其各项能力都得到了前所未有的突破，展现出极其华丽和强大的战斗姿态。'
    }
  ],
  15: [
    {
      id: 10090,
      name: '超级大针蜂',
      nameEn: 'Mega Beedrill',
      types: ['Bug','Poison'],
      stats: {hp:65,attack:150,defense:40,spAtk:15,spDef:80,speed:145},
      height: 1.4,
      weight: 40.5,
      ability: '适应力 (Adaptability)',
      description: '超级大针蜂的力量。'
    },
  ],
  18: [
    {
      id: 10073,
      name: '超级大比鸟',
      nameEn: 'Mega Pidgeot',
      types: ['Normal','Flying'],
      stats: {hp:83,attack:80,defense:80,spAtk:135,spDef:80,speed:121},
      height: 2.2,
      weight: 50.5,
      ability: '无防守 (No Guard)',
      description: '超级大比鸟的力量。'
    },
  ],
  65: [
    {
      id: 10037,
      name: '超级胡地',
      nameEn: 'Mega Alakazam',
      types: ['Psychic'],
      stats: {hp:55,attack:50,defense:65,spAtk:175,spDef:105,speed:150},
      height: 1.2,
      weight: 48.0,
      ability: '复制 (Trace)',
      description: '超级胡地的力量。'
    },
  ],
  80: [
    {
      id: 10071,
      name: '超级呆河马',
      nameEn: 'Mega Slowbro',
      types: ['Water','Psychic'],
      stats: {hp:95,attack:75,defense:180,spAtk:130,spDef:80,speed:30},
      height: 2.0,
      weight: 120.0,
      ability: '硬壳盔甲 (Shell Armor)',
      description: '超级呆河马的力量。'
    },
  ],
  115: [
    {
      id: 10039,
      name: '超级袋兽',
      nameEn: 'Mega Kangaskhan',
      types: ['Normal'],
      stats: {hp:105,attack:125,defense:100,spAtk:60,spDef:100,speed:100},
      height: 2.2,
      weight: 100.0,
      ability: '亲子爱 (Parental Bond)',
      description: '超级袋兽的力量。'
    },
  ],
  127: [
    {
      id: 10047,
      name: '超级凯罗斯',
      nameEn: 'Mega Heracross',
      types: ['Bug','Fighting'],
      stats: {hp:80,attack:185,defense:115,spAtk:40,spDef:105,speed:75},
      height: 1.7,
      weight: 62.5,
      ability: '飞行皮肤 (Aerilate)',
      description: '超级凯罗斯的力量。'
    },
  ],
  208: [
    {
      id: 10072,
      name: '超级大钢蛇',
      nameEn: 'Mega Steelix',
      types: ['Steel','Ground'],
      stats: {hp:75,attack:125,defense:230,spAtk:55,spDef:95,speed:30},
      height: 10.5,
      weight: 740.0,
      ability: '沙之力 (Sand Force)',
      description: '超级大钢蛇的力量。'
    },
  ],
  229: [
    {
      id: 10073,
      name: '超级黑鲁加',
      nameEn: 'Mega Pidgeot',
      types: ['Normal','Flying'],
      stats: {hp:83,attack:80,defense:80,spAtk:135,spDef:80,speed:121},
      height: 2.2,
      weight: 50.5,
      ability: '太阳之力 (Solar Power)',
      description: '超级黑鲁加的力量。'
    },
  ],
  308: [
    {
      id: 10076,
      name: '超级恰雷姆',
      nameEn: 'Mega Metagross',
      types: ['Steel','Psychic'],
      stats: {hp:80,attack:145,defense:150,spAtk:105,spDef:110,speed:110},
      height: 2.5,
      weight: 942.9,
      ability: '瑜伽之力 (Pure Power)',
      description: '超级恰雷姆的力量。'
    },
  ],
  310: [
    {
      id: 10055,
      name: '超级雷电兽',
      nameEn: 'Mega Manectric',
      types: ['Electric'],
      stats: {hp:70,attack:75,defense:80,spAtk:135,spDef:80,speed:135},
      height: 1.8,
      weight: 44.0,
      ability: '电气制造者 (Electric Surge)',
      description: '超级雷电兽的力量。'
    },
  ],
  319: [
    {
      id: 10070,
      name: '超级巨牙鲨',
      nameEn: 'Mega Sharpedo',
      types: ['Water','Dark'],
      stats: {hp:70,attack:140,defense:70,spAtk:110,spDef:65,speed:105},
      height: 2.5,
      weight: 130.3,
      ability: '加速 (Speed Boost)',
      description: '超级巨牙鲨的力量。'
    },
  ],
  323: [
    {
      id: 10087,
      name: '超级喷火驼',
      nameEn: 'Mega Camerupt',
      types: ['Fire','Ground'],
      stats: {hp:70,attack:120,defense:100,spAtk:145,spDef:105,speed:20},
      height: 2.5,
      weight: 320.5,
      ability: '终结之地 (Desolate Land)',
      description: '超级喷火驼的力量。'
    },
  ],
  334: [
    {
      id: 10080,
      name: '超级七夕青鸟',
      nameEn: 'Mega Pikachu rock star',
      types: ['Electric'],
      stats: {hp:35,attack:55,defense:40,spAtk:50,spDef:50,speed:90},
      height: 0.4,
      weight: 6.0,
      ability: '妖精皮肤 (Pixilate)',
      description: '超级七夕青鸟的力量。'
    },
  ],
  354: [
    {
      id: 10056,
      name: '超级诅咒娃娃',
      nameEn: 'Mega Banette',
      types: ['Ghost'],
      stats: {hp:64,attack:165,defense:75,spAtk:93,spDef:83,speed:75},
      height: 1.2,
      weight: 13.0,
      ability: '恶作剧之心 (Prankster)',
      description: '超级诅咒娃娃的力量。'
    },
  ],
  428: [
    {
      id: 10088,
      name: '超级长耳兔',
      nameEn: 'Mega Lopunny',
      types: ['Normal','Fighting'],
      stats: {hp:65,attack:136,defense:94,spAtk:54,spDef:96,speed:135},
      height: 1.3,
      weight: 28.3,
      ability: '胆量 (Scrappy)',
      description: '超级长耳兔的力量。'
    },
  ],
  460: [
    {
      id: 10060,
      name: '超级暴雪王',
      nameEn: 'Mega Abomasnow',
      types: ['Grass','Ice'],
      stats: {hp:90,attack:132,defense:105,spAtk:132,spDef:105,speed:30},
      height: 2.7,
      weight: 185.0,
      ability: '降雪 (Snow Warning)',
      description: '超级暴雪王的力量。'
    },
  ],
  475: [
    {
      id: 10068,
      name: '超级艾路雷朵',
      nameEn: 'Mega Gallade',
      types: ['Psychic','Fighting'],
      stats: {hp:68,attack:165,defense:95,spAtk:65,spDef:115,speed:110},
      height: 1.6,
      weight: 56.4,
      ability: '正义之心 (Justified)',
      description: '超级艾路雷朵的力量。'
    },
  ],
  531: [
    {
      id: 10069,
      name: '超级差不多娃娃',
      nameEn: 'Mega Audino',
      types: ['Normal','Fairy'],
      stats: {hp:103,attack:60,defense:126,spAtk:80,spDef:126,speed:50},
      height: 1.5,
      weight: 32.0,
      ability: '治愈之心 (Heal Heart)',
      description: '超级差不多娃娃的力量。'
    },
  ],
};
