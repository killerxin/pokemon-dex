/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  MapPin,
  Compass,
  CheckCircle2,
  Calendar,
  Camera,
  Search,
  Sparkles,
  Globe,
  Plus,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { useSaved } from '../utils/storage';
import { species } from '../data/pokemon';
import { memberView, type TeamMember } from '../utils/collections';
import { Art } from './PokemonCard';
import { getPokemonImageUrl } from '../utils/pokemonImage';

// Define the Center location data structure
interface PokemonCenterLocation {
  id: string;
  name: string;
  nameEn: string;
  city: string;
  region: 'Japan' | 'Taiwan' | 'Singapore' | 'USA' | 'Other';
  regionZh: string;
  lat: number;
  lng: number;
  address: string;
  addressZh: string;
  mascot: string; // Featured Mascot Pokemon (e.g. "和服皮卡丘 / 凤王")
  mascotPokeId?: number; // Corresponding Pokédex ID for artwork
  features: string[]; // Key store features
  description: string; // Long description of the center
  officialUrl?: string; // Link to official Pokemon Center site
}

// Check-in journal type saved in localStorage
interface CheckInRecord {
  date: string;
  note: string;
  companionPokeId?: number;
  companionFormId?: TeamMember['formId'];
  rating: number;
}

// Preset worldwide Pokemon Center locations
const POKEMON_CENTERS: PokemonCenterLocation[] = [
  {
    id: 'tokyo-dx',
    name: '宝可梦中心 东京DX',
    nameEn: 'Pokémon Center Tokyo DX & Cafe',
    city: '东京 (日本桥)',
    region: 'Japan',
    regionZh: '日本',
    lat: 35.6806,
    lng: 139.7746,
    address: 'Nihonbashi Takashimaya S.C. East Building 5F, 2-11-2 Nihonbashi, Chuo-ku, Tokyo',
    addressZh: '东京都中央区日本桥2丁目11-2 日本桥高岛屋S.C.东馆 5层',
    mascot: '初代御三家 (皮卡丘、妙蛙种子、小火龙、杰尼龟)',
    mascotPokeId: 25,
    features: ['全球首家常设宝可梦咖啡厅 (Pokémon Cafe)', '历史墙巨幅LED展示', '初代宝可梦1:1立像'],
    description: '坐落于富有历史底蕴的东京日本桥，这里不仅是商品最齐全的宝可梦中心之一，更开创了全世界首家实体的“宝可梦咖啡厅”。在这里，你可以品尝到各种皮卡丘、卡比兽主题的精致料理，并常常能偶遇前来互动的巨大皮卡丘人偶。',
    officialUrl: 'https://www.pokemon.co.jp/gp/pokecen/tokyodx/'
  },
  {
    id: 'shibuya',
    name: '宝可梦中心 涩谷',
    nameEn: 'Pokémon Center Shibuya',
    city: '东京 (涩谷)',
    region: 'Japan',
    regionZh: '日本',
    lat: 35.6620,
    lng: 139.6994,
    address: 'Shibuya PARCO 6F, 15-1 Udagawacho, Shibuya-ku, Tokyo',
    addressZh: '东京都涩谷区宇田川町15-1 涩谷PARCO 6层',
    mascot: '超梦 (Mewtwo) / 梦幻 (Mew)',
    mascotPokeId: 150,
    features: ['1:1 超梦高科技生命培养舱', 'Graffiti街头涂鸦风皮卡丘', '黑科技联动AR展示屏'],
    description: '位于涩谷潮流地标PARCO，这家概念店彻底打破了传统的温馨风格。门口立有一个1:1大小的巨型超梦，在培养舱内伴随着幽蓝光影进行深呼吸，极具震撼感。全店充满了潮流涂鸦、黑科技工业风设计，是街头时尚玩家与宝可梦碰撞的圣地。',
    officialUrl: 'https://www.pokemon.co.jp/gp/pokecen/shibuya/'
  },
  {
    id: 'mega-tokyo',
    name: '宝可梦中心 超级东京',
    nameEn: 'Pokémon Center Mega Tokyo',
    city: '东京 (池袋)',
    region: 'Japan',
    regionZh: '日本',
    lat: 35.7289,
    lng: 139.7191,
    address: 'Sunshine City Alpa 2F, 3-1-2 Higashi-Ikebukuro, Toshima-ku, Tokyo',
    addressZh: '东京都丰岛区东池袋3丁目1-2 Sunshine City 2层',
    mascot: '超级喷火龙Y / 皮卡丘',
    mascotPokeId: 6,
    features: ['Pikachu Sweets 甜品外带店', '全球首个 Pokémon GO Lab', '超大规模卡牌对战道馆'],
    description: '全日本乃至全球规模最大、历史最悠久的旗舰店。店内四处翱翔着超级喷火龙、快龙等大型宝可梦雕塑。这里融合了“Pikachu Sweets”外带甜点店 and 专门供训练家们线下面基切磋的“Pokémon GO Lab”，是所有宝可梦粉丝东京朝圣的第一站。',
    officialUrl: 'https://www.pokemon.co.jp/gp/pokecen/megatokyo/'
  },
  {
    id: 'skytree',
    name: '宝可梦中心 东京晴空塔店',
    nameEn: 'Pokémon Center Skytree Town',
    city: '东京 (墨田)',
    region: 'Japan',
    regionZh: '日本',
    lat: 35.7101,
    lng: 139.8107,
    address: 'Tokyo Solamachi East Yard 4F, 1-1-2 Oshiage, Sumida-ku, Tokyo',
    addressZh: '东京都墨田区押上1丁目1-2 东京晴空街道 4层',
    mascot: '烈空坐 (Rayquaza) / 皮卡丘',
    mascotPokeId: 384,
    features: ['1:1 闪光/常规双形态黑白烈空坐悬空立像', '晴空塔限定抱抱毛绒玩偶'],
    description: '坐落于世界高塔“东京晴空塔”的商业街Solamachi中。由于象征着天空，这家店特地选用了天空的霸主——传说中的宝可梦“烈空坐”作为主打。店头盘旋着一条巨大的常规绿烈空坐和一头黑色的闪光烈空坐，极富冲击感。',
    officialUrl: 'https://www.pokemon.co.jp/gp/pokecen/skytree/'
  },
  {
    id: 'yokohama',
    name: '宝可梦中心 横滨',
    nameEn: 'Pokémon Center Yokohama',
    city: '横滨',
    region: 'Japan',
    regionZh: '日本',
    lat: 35.4550,
    lng: 139.6315,
    address: 'Landmark Plaza 4F, 2-2-1 Minatomirai, Nishi-ku, Yokohama',
    addressZh: '神奈川县横滨市西区港未来2丁目2-1 横滨地标大厦 4层',
    mascot: '皮卡丘 (水手服/冲浪) / 苍响 / 藏玛然特',
    mascotPokeId: 888,
    features: ['海洋港口主题装潢', '水属性宝可梦大聚会', '横滨海风水手皮卡丘限定'],
    description: '位于风景秀丽的横滨港未来，整家店采用了深邃高雅的蓝色海洋风格。以港口都市为灵感，这里拥有身着水手制服或抱着救生圈的横滨限定皮卡丘周边。门口更有雄伟的苍响、藏玛然特巨像迎接训练家。',
    officialUrl: 'https://www.pokemon.co.jp/gp/pokecen/yokohama/'
  },
  {
    id: 'osaka-dx',
    name: '宝可梦中心 大阪DX',
    nameEn: 'Pokémon Center Osaka DX & Cafe',
    city: '大阪 (心斋桥)',
    region: 'Japan',
    regionZh: '日本',
    lat: 34.6722,
    lng: 135.5011,
    address: 'Daimaru Shinsaibashi Main Building 9F, 1-7-1 Shinsaibashisuji, Chuo-ku, Osaka',
    addressZh: '大阪市中央区心斋桥筋1丁目7-1 大丸心斋桥店本馆 9层',
    mascot: '传说三圣鸟 (急冻鸟、闪电鸟、火焰鸟) / 喵喵',
    mascotPokeId: 145,
    features: ['关西首家宝可梦咖啡厅', '传说三圣鸟华丽巨雕', '关西特色“章鱼烧”皮卡丘'],
    description: '坐落于繁华的心斋桥大丸百货，一进门就能看见震撼眼球的初代三圣鸟（急冻鸟、闪电鸟、火焰鸟）巨幅雕像。这里同样设有超人气宝可梦咖啡厅，并出售极具大阪市井风情的限定周边（比如头顶章鱼烧、手拿折扇的皮卡丘）。',
    officialUrl: 'https://www.pokemon.co.jp/gp/pokecen/osakadx/'
  },
  {
    id: 'kyoto',
    name: '宝可梦中心 京都',
    nameEn: 'Pokémon Center Kyoto',
    city: '京都',
    region: 'Japan',
    regionZh: '日本',
    lat: 35.0037,
    lng: 135.7621,
    address: 'Suina Muromachi 2F, 78 Kankobokokocho, Shimogyo-ku, Kyoto',
    addressZh: '京都市下京区四条通室町东入函谷鉾町78 Suina室町 2层',
    mascot: '舞妓皮卡丘 / 凤王',
    mascotPokeId: 250,
    features: ['京都古都木质风装潢', '和服舞妓皮卡丘限定', '凤王天棚精美壁画'],
    description: '完美将宝可梦与日本古都文化结合的代表作。全店采用优雅的和式木质格调，棚顶上画有华丽翱翔的传说宝可梦“凤王”。你可以在这里买到身着精致日本传统和服、化着优雅妆容的“舞妓皮卡丘”毛绒玩具，具有极高的收藏价值。',
    officialUrl: 'https://www.pokemon.co.jp/gp/pokecen/kyoto/'
  },
  {
    id: 'kanazawa',
    name: '宝可梦中心 金泽',
    nameEn: 'Pokémon Center Kanazawa',
    city: '金泽',
    region: 'Japan',
    regionZh: '日本',
    lat: 36.5781,
    lng: 136.6482,
    address: 'Kanazawa Hyakubangai Rinto, 1-1 Kinoshinbomachi, Kanazawa, Ishikawa',
    addressZh: '石川县金泽市木新保町1-1 金泽百番街 Rinto 1层',
    mascot: '美纳斯 (Milotic) / 加贺传统金箔皮卡丘',
    mascotPokeId: 350,
    features: ['绝美和风美纳斯流水立雕', '金泽传统金箔特制特产周边', '古典日本北陆传统美术设计'],
    description: '以加贺百万石的传统手工艺与金箔文化著称。金泽店的核心形象是一尊在流水莲花中傲然独立、流光溢彩的1:1“美纳斯”雕像，被誉为最美丽的宝可梦中心。你可以买到身上贴有金箔纸、具有极高工艺价值的金泽限定和服皮卡丘。',
    officialUrl: 'https://www.pokemon.co.jp/gp/pokecen/kanazawa/'
  },
  {
    id: 'hiroshima',
    name: '宝可梦中心 广岛',
    nameEn: 'Pokémon Center Hiroshima',
    city: '广岛',
    region: 'Japan',
    regionZh: '日本',
    lat: 34.3954,
    lng: 132.4552,
    address: 'Sogo Hiroshima Main Building 6F, 6-27 Motomachi, Naka-ku, Hiroshima',
    addressZh: '广岛市中区基町6-27 广岛SOGO本馆 6层',
    mascot: '红色暴鲤龙 (Shiny Gyarados) / 皮卡丘',
    mascotPokeId: 130,
    features: ['超震撼红色暴鲤龙与金色鲤鱼王立像', '红叶、棒球运动风皮卡丘限定周边'],
    description: '坐落在风景宜人的广岛市中心，这家店的吉祥物是非常罕见的异色“红色暴鲤龙”。门口展出的红色暴鲤龙与金色鲤鱼王雕像展现了极富朝气和拼搏精神的生命力。限定商品多融入了广岛标志性的红叶以及当地狂热的棒球运动文化。',
    officialUrl: 'https://www.pokemon.co.jp/gp/pokecen/hiroshima/'
  },
  {
    id: 'sapporo',
    name: '宝可梦中心 札幌',
    nameEn: 'Pokémon Center Sapporo',
    city: '札幌',
    region: 'Japan',
    regionZh: '日本',
    lat: 43.0686,
    lng: 141.3508,
    address: 'Daimaru Sapporo 8F, 4-7 Kita 5-jo Nishi, Chuo-ku, Sapporo',
    addressZh: '北海道札幌市中央区北5条西4丁目7 大丸札幌店 8层',
    mascot: '阿罗拉六尾 / 冰砌鹅 / 冰六尾',
    mascotPokeId: 37,
    features: ['冬季雪国森林主题装潢', '北海道阿罗拉雪原六尾玩偶限定', '冰雪宝可梦冰晶互动台'],
    description: '地处日本最北端的冰雪省份北海道。全店洋溢着清爽浪漫的雪国和白桦林气息。吉祥物是阿罗拉地区冰属性的雪六尾，毛茸茸的白色尾巴与冰砌鹅在店头与顾客亲切招手，是来到充满冰雪魅力的札幌必去的二次元天堂。',
    officialUrl: 'https://www.pokemon.co.jp/gp/pokecen/sapporo/'
  },
  {
    id: 'singapore',
    name: '宝可梦中心 新加坡',
    nameEn: 'Pokémon Center Singapore',
    city: '新加坡',
    region: 'Singapore',
    regionZh: '新加坡',
    lat: 1.3602,
    lng: 103.9898,
    address: 'Jewel Changi Airport #04-201/202, 78 Airport Boulevard, Singapore',
    addressZh: '新加坡樟宜机场 星耀樟宜 (Jewel Changi) 4层 #04-201/202',
    mascot: '机长皮卡丘 / 乘务员拉普拉斯 / 咆哮虎',
    mascotPokeId: 131,
    features: ['日本本土以外首家海外常设店', '樟宜机场飞行机组制服皮卡丘', '拉普拉斯巨型背载池塘'],
    description: '位于著名的樟宜机场“星耀樟宜”内，是除日本以外在亚洲建立的第一家海外常设宝可梦中心。吉祥物是背着小皮卡丘的拉普拉斯，以及身穿帅气机长、乘务员制服的樟宜机场限定款皮卡丘，每次飞离或抵达新加坡时都绝对不能错过！',
    officialUrl: 'https://www.instagram.com/pokemon.singapore/'
  },
  {
    id: 'taipei',
    name: '宝可梦中心 台北',
    nameEn: 'Pokémon Center Taipei',
    city: '台北',
    region: 'Taiwan',
    regionZh: '台湾',
    lat: 25.0361,
    lng: 121.5674,
    address: 'Shin Kong Mitsukoshi Xinyi Place A11 3F, No. 11, Songshou Rd, Xinyi District, Taipei City',
    addressZh: '台北市信义区松寿路11号 新光三越台北信义新天地A11馆 3层',
    mascot: '快龙 (Dragonite) / 熊徒弟 / 胖丁 / 甜竹竹',
    mascotPokeId: 149,
    features: ['1:1 怀抱水果的巨型快龙', '宝可梦特色台湾夜市美食限定周边', '传统灯笼与自然森林交织的设计'],
    description: '2023年12月轰动开幕。台北店以台湾得天独厚、生意盎然的碧绿森林和岛屿风情为设计理念。入口立有1:1大小的快龙温和地张开双臂，上面骑着可爱的皮卡丘。开幕限定周边里包含了皮卡丘手提台湾传统茄芷袋、品尝台湾夜市甜点等爆款，诚意满满。',
    officialUrl: 'https://www.facebook.com/Pokemon.official.tw/'
  },
  {
    id: 'okinawa',
    name: '宝可梦中心 冲绳',
    nameEn: 'Pokémon Center Okinawa',
    city: '冲绳',
    region: 'Japan',
    regionZh: '日本',
    lat: 26.3152,
    lng: 127.7941,
    address: 'Aeon Mall Okinawa Rycom 1F, Toyohara, Kitanakagusuku, Nakagami District, Okinawa',
    addressZh: '冲绳县中头郡北中城村字比嘉 AEON MALL 冲绳来客梦 1层',
    mascot: '风速狗 (Okinawan Arcanine) / 皮卡丘',
    mascotPokeId: 59,
    features: ['冲绳传统琉球狮风速狗巨型雕像', '热带椰风与扶桑花手绘壁画', '冲绳限定传统三线琴、沙滩周边'],
    description: '充满阳光、沙滩和热带椰风气息。门口有冲绳传统“守护狮”造型的风速狗威风伫立。店内限定商品充斥着冲绳花衬衫皮卡丘、扶桑花波加曼、以及冲绳海滩戏水主题，浓厚的海岛度假风情让人心情大好。',
    officialUrl: 'https://www.pokemon.co.jp/gp/pokecen/okinawa/'
  },
  {
    id: 'seoul-popup',
    name: '宝可梦首尔闪烁Popup店',
    nameEn: 'Pokémon POP-UP Store Seoul',
    city: '首尔',
    region: 'Other',
    regionZh: '韩国',
    lat: 37.5112,
    lng: 127.0981,
    address: 'Lotte World Mall, 300 Olympic-ro, Songpa-gu, Seoul',
    addressZh: '韩国首尔松坡区奥林匹克路300 乐天世界购物中心',
    mascot: '韩服皮卡丘 / 梦幻 (Mew)',
    mascotPokeId: 151,
    features: ['不定期大型巨型宝可梦飞行气球展', '韩服限定版皮卡丘周边', '卡牌大师赛（WCS）线下直营对战专区'],
    description: '坐落于首尔地标乐天世界塔（Lotte World Mall），是不定期开设的超大型官方特设店。这里常伴有高达数米的巨型充气皮卡丘或乘龙漂浮在室外湖畔，并出售专门身着精美传统韩服（Hanbok）的收藏款皮卡丘，每次活动都会吸引数万名训练家排队购买。',
    officialUrl: 'https://pokemonkorea.co.kr/'
  },
  {
    id: 'london-popup',
    name: '宝可梦伦敦经典纪念店',
    nameEn: 'Pokémon Center London Pop-Up',
    city: '伦敦',
    region: 'Other',
    regionZh: '英国',
    lat: 51.5074,
    lng: -0.1278,
    address: 'Westfield London, Ariel Way, Shepherds Bush, London W12 7GF',
    addressZh: '英国伦敦谢泼德斯布什 韦斯特菲尔德伦敦购物中心',
    mascot: '绅士高帽皮卡丘 (Gentleman Pikachu)',
    mascotPokeId: 25,
    features: ['英伦风伞与礼帽皮卡丘纪念款', '英国皇家主题定制宝可梦卡牌套组', '伦敦经典红色双层巴士打卡点'],
    description: '曾作为伦敦WCS世界锦标赛期间最轰动的期间限定宝可梦中心开幕。这家店将传统的英伦绅士风格发挥到了极致，主打戴着精致高礼帽、手握一把英伦雨伞的英式贵族绅士皮卡丘，成为了全球训练家高价求购的神级限定周边。',
    officialUrl: 'https://www.pokemoncenter.com/en-gb'
  },
  {
    id: 'nintendo-ny',
    name: '任天堂纽约旗舰店',
    nameEn: 'Nintendo New York',
    city: '纽约',
    region: 'USA',
    regionZh: '美国',
    lat: 40.7589,
    lng: -73.9790,
    address: '10 Rockefeller Plaza, New York, NY 10020, United States',
    addressZh: '美国纽约洛克菲勒广场10号',
    mascot: '超大巨型皮卡丘 / 马里奥',
    mascotPokeId: 25,
    features: ['两层超大任天堂全明星殿堂', '北美唯一的超巨型皮卡丘立雕', '限定黄铜质感纪念徽章'],
    description: '坐落于纽约洛克菲勒中心的核心地带，虽然是任天堂旗舰店，但整整二层全部留给了宝可梦帝国。这里立有北美规模最大的皮卡丘巨像，提供大量极具美式风格、独此一家的Poké Ball T恤、经典款连帽衫以及任天堂纽约独家纪念品。',
    officialUrl: 'https://www.nintendonyc.com/'
  }
];

function restoreCheckIns(saved: Record<string, CheckInRecord>) {
  return Object.fromEntries(Object.entries(saved).filter(([, entry])=>
    entry && typeof entry.date === 'string' && typeof entry.note === 'string' &&
    Number.isInteger(entry.rating) && entry.rating >= 1 && entry.rating <= 5 &&
    (entry.companionPokeId == null || Number.isSafeInteger(entry.companionPokeId))
  ));
}

export function PokemonCenterMap({
  team = [], custom = [], isShinyMode = false,
}: { team?: TeamMember[]; custom?: TeamMember[]; isShinyMode?: boolean }) {
  const [chosenCenter, setSelectedCenter] = useState<PokemonCenterLocation>(POKEMON_CENTERS[0]);

  // Search and Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  const [checkIns,setCheckIns]=useSaved<Record<string,CheckInRecord>>('center_checkins',{},restoreCheckIns);
  // Current check-in edit form state
  const [checkInNote, setCheckInNote] = useState('');
  const [checkInCompanion, setCheckInCompanion] = useState<number>(
    team && team.length > 0 ? team[0].id : 25 // Default to first team member or Pikachu
  );
  const [checkInRating, setCheckInRating] = useState<number>(5);
  const [showCheckInForm, setShowCheckInForm] = useState(false);

  const query = searchQuery.trim().toLowerCase();
  const filteredCenters = POKEMON_CENTERS.filter(center =>
    (selectedRegion === 'all' || center.region === selectedRegion) &&
    [center.name, center.city, center.nameEn, center.regionZh].some(text => text.toLowerCase().includes(query))
  );
  // An open journal stays attached to the original location while searching.
  const selectedCenter = showCheckInForm || filteredCenters.includes(chosenCenter)
    ? chosenCenter : filteredCenters[0] ?? chosenCenter;

  const closeDraft = () => {
    setShowCheckInForm(false);
    setCheckInNote('');
    setCheckInRating(5);
    setCheckInCompanion(team[0]?.id ?? 25);
  };

  // Handle new check-in submission
  const handleAddCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord: CheckInRecord = {
      date: new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' }),
      note: checkInNote.trim(),
      companionPokeId: checkInCompanion,
      companionFormId: team.find((m) => m.id === checkInCompanion)?.formId,
      rating: checkInRating
    };

    setCheckIns(prev => ({
      ...prev,
      [selectedCenter.id]: newRecord
    }));

    closeDraft();
  };

  // Handle remove check-in
  const handleRemoveCheckIn = (centerId: string) => {
    if (window.confirm('确定要删除这条打卡回忆手账吗？')) {
      setCheckIns(prev => {
         const copy = { ...prev };
         delete copy[centerId];
         return copy;
      });
    }
  };

  const record = checkIns[selectedCenter.id];
  const isCheckedIn = !!record;
  const companionId = record?.companionPokeId ?? 25;
  const base = species.get(companionId) ?? custom.find((p) => p.id === companionId)
    ?? team.find((member) => member.id === companionId);
  const companion = base && memberView({ ...base, formId: record?.companionFormId });
  const totalCheckedInCount = POKEMON_CENTERS.filter(c=>checkIns[c.id]).length;

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden flex flex-col lg:flex-row min-h-[680px]" id="pokemon-center-passport">
      
      {/* LEFT SIDEBAR: List of Locations */}
      <div className="w-full lg:w-[350px] border-r border-gray-100 bg-slate-50/50 flex flex-col shrink-0">
        
        {/* Passport Title Header */}
        <div className="p-5 border-b border-gray-100 bg-white">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Compass className="text-indigo-600 animate-spin-slow" size={20} />
              <h2 className="text-sm font-black tracking-wider text-slate-800">宝可梦圣地旅行护照</h2>
            </div>
            <span className="bg-indigo-50 text-indigo-700 text-[10px] font-black px-2 py-0.5 rounded-full font-mono">
              PASSPORT
            </span>
          </div>
          
          {/* Progress Indicator */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-3 border border-indigo-100/30 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">全球圣地打卡进度</span>
              <span className="text-xs font-black text-slate-800 mt-0.5">
                已点亮 <span className="text-indigo-600 text-sm">{totalCheckedInCount}</span> / {POKEMON_CENTERS.length} 处
              </span>
            </div>
            {/* Minimal Progress Circle */}
            <div className="relative w-10 h-10 flex items-center justify-center font-mono text-[10px] font-bold text-indigo-600 bg-white rounded-full shadow-xs border border-indigo-100">
              {Math.round((totalCheckedInCount / POKEMON_CENTERS.length) * 100)}%
            </div>
          </div>
        </div>

        {/* Search & Filter Boxes */}
        <div className="p-4 border-b border-gray-100 bg-white space-y-2">
          {/* Search Inputs */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={13} />
            <input
              type="text"
              placeholder="搜索城市、名字或英文..."
              aria-label="搜索宝可梦中心" value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-[11px] border border-gray-100 bg-gray-50 rounded-xl pl-8 pr-3 py-2 focus:outline-none focus:border-indigo-300 focus:bg-white transition-all"
            />
          </div>

          {/* Region Filter Buttons */}
          <div className="flex flex-wrap gap-1 pt-1">
            {[
              { id: 'all', label: '全部' },
              { id: 'Japan', label: '日本' },
              { id: 'Taiwan', label: '台湾' },
              { id: 'Singapore', label: '新加坡' },
              { id: 'USA', label: '美国' },
              { id: 'Other', label: '其他' }
            ].map((reg) => (
              <button
                key={reg.id}
                aria-pressed={selectedRegion === reg.id}
                onClick={() => setSelectedRegion(reg.id)}
                className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                  selectedRegion === reg.id
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-gray-500 border-gray-100 hover:bg-gray-50'
                }`}
              >
                {reg.label}
              </button>
            ))}
          </div>
        </div>

        {/* List scroll area */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2 max-h-[255px] lg:max-h-[520px]">
          {filteredCenters.map((center) => {
            const hasChecked = !!checkIns[center.id];
            const isCurrent = selectedCenter.id === center.id;
            return (
              <button
                key={center.id}
                onClick={() => {
                  if(center.id!==selectedCenter.id || center.id!==chosenCenter.id){
                    if(showCheckInForm&&checkInNote.trim()&&!window.confirm('切换地点会放弃当前草稿，继续吗？')) return;
                    closeDraft();
                    setSelectedCenter(center);
                  }
                  if(window.innerWidth<1024)document.getElementById('center-details')?.scrollIntoView({block:'start'});
                }}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex justify-between items-start ${
                  isCurrent
                    ? 'bg-white border-indigo-200 shadow-sm shadow-indigo-100/50 ring-2 ring-indigo-50'
                    : 'bg-white hover:bg-slate-50 border-gray-100'
                }`}
              >
                <div className="flex-1 min-w-0 pr-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="bg-slate-100 text-slate-600 text-[9px] font-extrabold px-1.5 py-0.5 rounded-md">
                      {center.city}
                    </span>
                    <span className="text-[9px] font-bold text-gray-400">
                      #{center.regionZh}
                    </span>
                  </div>
                  <h3 className="text-xs font-black text-slate-800 mt-1.5 truncate">
                    {center.name}
                  </h3>
                  <p className="text-[10px] text-gray-400 font-medium font-mono mt-0.5 truncate">
                    {center.nameEn}
                  </p>
                </div>
                
                {/* Stamp Icon badge */}
                <div className="shrink-0 pt-1">
                  {hasChecked ? (
                    <div className="h-6 w-6 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-200 shadow-inner">
                      <Sparkles size={11} className="animate-pulse" />
                    </div>
                  ) : (
                    <div className="h-6 w-6 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-300 hover:text-gray-400 hover:bg-gray-100 transition-colors">
                      <MapPin size={11} />
                    </div>
                  )}
                </div>
              </button>
            );
          })}

          {filteredCenters.length === 0 && (
            <div className="text-center py-12 px-4 text-gray-400">
              <Compass size={24} className="mx-auto mb-2 text-gray-300 stroke-1" />
              <p className="text-xs font-medium">未找到匹配的宝可梦中心店铺</p>
            </div>
          )}
        </div>

        {/* Global status footer info */}
        <div className="p-3.5 bg-slate-100/50 border-t border-gray-100 flex items-center justify-between text-[10px] font-semibold text-gray-500">
          <span className="flex items-center gap-1">
            <Globe size={11} className="text-indigo-500" />
            <span>旅行指南</span>
          </span>
          <span className="text-emerald-600 font-bold">
            本地资料
          </span>
        </div>
      </div>

      {/* RIGHT DISPLAY PANEL: Details + Interactive MAP or Manual handbooks */}
      <div hidden={!filteredCenters.length && !showCheckInForm} id="center-details" className="min-w-0 scroll-mt-20 flex-1 flex flex-col bg-white">
        
        {/* Navigation bar between Tabs */}
        <div className="border-b border-gray-100 px-5 py-3.5 flex flex-wrap justify-between items-center gap-2 bg-slate-50/30">
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold text-gray-500">{showCheckInForm ? "正在记录" : "当前地点"}</span>
            <span className="text-xs font-black text-slate-800">{selectedCenter.name}</span>
          </div>
        </div>

        {/* Tab Panel Content: INFO, PLANNERS, HANDBOOKS */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 lg:max-h-[580px]">
            
            {/* Header banner card with nice graphics */}
            <div className="relative bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-5 rounded-3xl overflow-hidden shadow-md">
              {/* Background gradient decorative circle */}
              <div className="absolute right-0 top-0 w-36 h-36 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute left-1/3 bottom-0 w-24 h-24 bg-purple-500/10 rounded-full blur-xl pointer-events-none" />
              
              {/* Mascot sprite float overlay */}
              {selectedCenter.mascotPokeId && (
                <div className="absolute right-4 bottom-2 w-28 h-28 opacity-25 md:opacity-40 select-none pointer-events-none">
                  <img
                    src={getPokemonImageUrl(selectedCenter.mascotPokeId, isShinyMode)}
                    alt="mascot"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain filter drop-shadow-lg"
                  />
                </div>
              )}

              <div className="relative z-10 max-w-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-amber-400 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {selectedCenter.city}
                  </span>
                  <span className="text-[10px] text-indigo-200 font-mono font-bold">
                    GPS: {selectedCenter.lat.toFixed(4)}, {selectedCenter.lng.toFixed(4)}
                  </span>
                </div>
                <h2 className="text-lg font-black tracking-wide leading-tight">{selectedCenter.name}</h2>
                <p className="text-[11px] font-mono font-medium text-slate-300 mt-0.5">{selectedCenter.nameEn}</p>
                
                <p className="text-xs text-slate-200 mt-4 leading-relaxed font-normal">
                  {selectedCenter.description}
                </p>
              </div>
            </div>

            {/* Quick Details Grid - Wide Card */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-5 space-y-3.5">
              <h3 className="text-xs font-black text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <MapPin className="text-rose-500" size={13} />
                <span>店铺基本面信息</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <span className="text-[10px] font-bold text-gray-400 block">详细地址</span>
                  <span className="text-xs text-gray-600 font-medium block mt-0.5">
                    {selectedCenter.addressZh}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono block mt-0.5 leading-tight">
                    {selectedCenter.address}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-gray-400 block">店铺守护星 (Mascots)</span>
                  <span className="text-xs text-indigo-700 font-black block mt-0.5 flex items-center gap-1">
                    <Sparkles size={11} className="text-amber-500" />
                    <span>{selectedCenter.mascot}</span>
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-gray-400 block">限定特色 (Highlights)</span>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {selectedCenter.features.map((f, i) => (
                      <span key={i} className="bg-white text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-lg border border-gray-100 flex items-center gap-1">
                        <CheckCircle2 size={9} className="text-emerald-500" />
                        <span>{f}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {selectedCenter.officialUrl && (
                <div className="pt-2 border-t border-slate-100/50">
                  <a
                    href={selectedCenter.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-black text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                  >
                    <span>查看官方信息</span>
                    <ExternalLink size={10} />
                  </a>
                </div>
              )}
            </div>

            {/* Check-In Handbook Diary Container */}
            <div className="border border-indigo-100/40 bg-indigo-50/10 rounded-3xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100/30 pb-3">
                <div className="flex items-center gap-1.5">
                  <Camera className="text-indigo-600" size={15} />
                  <h3 className="text-xs font-black text-slate-800">旅行手账</h3>
                </div>

                {!isCheckedIn && !showCheckInForm && (
                  <button
                    onClick={() => {setSelectedCenter(selectedCenter); setShowCheckInForm(true);}}
                    className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl shadow-sm transition-all cursor-pointer"
                  >
                    <Plus size={12} />
                    <span>写一篇打卡日记</span>
                  </button>
                )}
              </div>

              {/* Check-In Write Form */}
              {showCheckInForm && (
                <form onSubmit={handleAddCheckIn} className="bg-white border border-indigo-100 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-700">圣地巡礼日志草稿</span>
                    <button
                      type="button"
                      onClick={closeDraft}
                      className="text-gray-400 hover:text-gray-600 text-[10px] font-bold"
                    >
                      取消
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <label className="text-[9px] font-bold text-gray-400 block mb-1">本次旅行的宝可梦同伴 (Companion Pokémon)</label>
                      <select
                        aria-label="旅行同伴" value={checkInCompanion}
                        onChange={(e) => setCheckInCompanion(Number(e.target.value))}
                        className="w-full text-xs border border-gray-100 bg-gray-50 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-300 transition-all font-bold text-gray-600 cursor-pointer"
                      >
                        {team && team.length > 0 ? (
                          team.map((poke, idx) => (
                            <option key={`${poke.id}-${idx}`} value={poke.id}>
                              【战队同伴】{memberView(poke).name}
                            </option>
                          ))
                        ) : (
                          <>
                            <option value={25}>【精灵】皮卡丘 (Pikachu)</option>
                            <option value={149}>【精灵】快龙 (Dragonite)</option>
                            <option value={150}>【精灵】超梦 (Mewtwo)</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div>
                      <label className="text-[9px] font-bold text-gray-400 block mb-1">巡礼评级</label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            aria-pressed={star===checkInRating} aria-label={star+" 星"} onClick={() => setCheckInRating(star)}
                            className="text-lg cursor-pointer w-11 h-11 rounded-xl"
                          >
                            {star <= checkInRating ? '⭐' : '☆'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-[9px] font-bold text-gray-400 block mb-1">写下旅行心声 / 购买战利品记录</label>
                      <textarea
                        value={checkInNote}
                        onChange={(e) => setCheckInNote(e.target.value)}
                        aria-label="打卡日记" placeholder="写下这次旅行的回忆…"
                        rows={3}
                        className="w-full text-xs border border-gray-100 bg-gray-50 rounded-lg p-2.5 focus:outline-none focus:border-indigo-300 transition-all placeholder:text-gray-400"
                        maxLength={200}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 rounded-xl transition-all cursor-pointer shadow-xs"
                  >
                    保存打卡日记
                  </button>
                </form>
              )}

              {/* Check-In Polaroid Card Display */}
              {isCheckedIn && (
                <div className="flex flex-col lg:flex-row gap-5 items-stretch bg-white border border-gray-100 rounded-3xl p-5 shadow-xs relative">
                  
                  {/* Polaroid Frame */}
                  <div className="w-[150px] bg-slate-50 border border-gray-200 p-2 pb-5 flex flex-col items-center shadow-md rounded-md mx-auto md:mx-0">
                    <div className="relative w-full aspect-square bg-gradient-to-tr from-indigo-100 via-sky-50 to-white rounded-sm overflow-hidden border border-gray-200 flex items-center justify-center p-1">
                      {/* Companion Pokemon Image */}
                      <div className="journal-companion h-24 w-24 drop-shadow-md">
                        {companion ? (
                          <Art p={companion.p} form={companion.variant} shiny={isShinyMode} priority />
                        ) : (
                          <img src="/ball.svg" alt="同伴资料暂不可用" className="h-full w-full" />
                        )}
                      </div>
                      {/* Little cute photoprint badge */}
                      <span className="absolute bottom-1 right-1 bg-white/80 text-[7px] font-extrabold text-indigo-600 px-1 py-0.5 rounded-sm">
                        CAM POSE
                      </span>
                    </div>
                    {/* Polaroid signature caption */}
                    <span className="text-[10px] font-black text-gray-500 font-serif mt-3 text-center tracking-wider truncate w-full">
                      {companion?.name ?? '旅行同伴'}
                    </span>
                  </div>

                  {/* Diary notes area */}
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="bg-amber-400 text-slate-900 text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                          <Sparkles size={9} />
                          <span>已巡礼 (STAMPED)</span>
                        </span>
                        
                        <button
                          aria-label="删除打卡日记" onClick={() => handleRemoveCheckIn(selectedCenter.id)}
                          className="text-gray-300 hover:text-red-500 transition-colors p-1"
                          title="删除回忆手账"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      <div className="space-y-1">
                        <div className="text-[10px] text-gray-400 font-bold flex items-center gap-1.5">
                          <Calendar size={11} />
                          <span>巡礼日期　{checkIns[selectedCenter.id].date}</span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          <span className="text-[10px] text-gray-400 font-bold">圣地评分　</span>
                          <span aria-label={checkIns[selectedCenter.id].rating+" 星"}>{'⭐'.repeat(checkIns[selectedCenter.id].rating)}</span>
                        </div>
                      </div>

                      <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100 text-xs text-gray-600 leading-relaxed italic relative">
                        <span className="text-lg text-indigo-200 absolute -top-1 -left-1 font-serif select-none">“</span>
                        <p className="relative z-10 pl-2">
                          {checkIns[selectedCenter.id].note}
                        </p>
                      </div>
                    </div>

                    <div className="text-[9px] text-gray-400 font-bold border-t border-gray-50 pt-3 flex justify-between items-center mt-3">
                      <span>我的旅行手账</span>
                      <span className="text-indigo-500">ID: PC-{selectedCenter.id.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
              )}

              {!isCheckedIn && !showCheckInForm && (
                <div className="text-center py-6 text-gray-400">
                  <Camera size={20} className="mx-auto mb-1 text-gray-300 stroke-1" />
                  <p className="text-[11px] font-medium">你还没有记录关于 {selectedCenter.name} 的旅行回忆手账，快点击右上角写一篇吧！</p>
                </div>
              )}

            </div>
          </div>

      </div>
    </div>
  );
}
