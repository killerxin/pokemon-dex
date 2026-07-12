/**
 * 宝可梦图鉴版本号与更新日志
 * 版本格式：主版本.次版本.修订号
 */
export const APP_VERSION = '1.0.0';

export interface VersionEntry {
  version: string;
  date: string;
  changes: string[];
}

export const CHANGELOG: VersionEntry[] = [
  {
    version: '1.0.0',
    date: '2026-07-12',
    changes: [
      '项目初始化完成',
      '全 1025 只宝可梦数据接入（PokeAPI）',
      '宝可梦详情页（简介、种族值、特性、进化链、招式）',
      '技能查询模块（升级招式/传授招式/技能机器）',
      '形态切换（MEGA / 地区形态 / G-MAX）',
      '卡牌检索（PTCG 中文/英文/日文卡库）',
      '属性筛选、特殊形态筛选、搜索与排序',
      '宝可梦叫声播放',
      '所有数据在中英文之间切换',
    ],
  },
];
