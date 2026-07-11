/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 可超极巨化（Gigantamax）宝可梦的全国图鉴基础 ID 列表。
 * 数据依据 PokeAPI 中名称以 "-gmax" 结尾的变体对应的基础物种整理。
 */

export const GIGANTAMAX_IDS: number[] = [
  3, 6, 9, 12, 25, 52, 68, 94, 99, 131, 133, 143, 569, 809, 812, 815, 818, 823,
  826, 834, 839, 841, 842, 844, 849, 851, 858, 861, 869, 879, 884, 892, 10184, 10191,
];

export function isGigantamax(id: number): boolean {
  return GIGANTAMAX_IDS.includes(id);
}
