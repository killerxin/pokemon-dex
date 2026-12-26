import { getTypeWeaknesses, TYPE_MAP } from './pokemon';
import { memberView, type TeamMember } from '../utils/collections';
import type { PokemonStats } from '../types/pokemon';

export const attributes: Record<keyof PokemonStats, string> = {
  hp: 'HP',
  attack: '攻击',
  defense: '防御',
  spAtk: '特攻',
  spDef: '特防',
  speed: '速度',
};
export function analyzeTeam(roster: TeamMember[]) {
  const members = roster.map(memberView);
  const averages = (Object.keys(attributes) as (keyof PokemonStats)[]).map((key) => ({
    name: attributes[key],
    key,
    value: members.length
      ? Math.round(members.reduce((sum, item) => sum + item.stats[key], 0) / members.length)
      : 0,
  }));
  const profiles = members.map((m) => getTypeWeaknesses(m.types));
  const defense = Object.keys(TYPE_MAP).map((type) => {
    const values = profiles.map((m) => m[type]);
    return {
      type,
      values,
      weak: values.filter((v) => v > 1).length,
      resist: values.filter((v) => v > 0 && v < 1).length,
      immune: values.filter((v) => v === 0).length,
    };
  });
  const shared = defense.filter((r) => r.weak >= 2).sort((a, b) => b.weak - a.weak);
  const coverage = defense
    .filter((r) => r.resist + r.immune >= 2)
    .sort((a, b) => b.resist + b.immune - a.resist - a.immune);
  return { members, averages, defense, shared, coverage };
}
