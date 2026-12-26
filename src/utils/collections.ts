import { species, TYPE_MAP } from '../data/pokemon';
import { battleForms, displayNames, rowKey, type BattleForm } from '../data/dex';
import type { Pokemon, PokemonStats } from '../types/pokemon';

const stats: (keyof PokemonStats)[] = ['hp', 'attack', 'defense', 'spAtk', 'spDef', 'speed'];
const nonempty = (v: unknown) => typeof v === 'string' && v.trim().length > 0;

// Older saves may contain partial generators' output. Never replace a real species
// with a corrupt local record, and never write a repair just by opening the page.
export function isCustomPokemon(value: unknown): value is Pokemon & { isCustom: true } {
  if (!value || typeof value !== 'object') return false;
  const p = value as Partial<Pokemon>;
  if (
    p.isCustom !== true ||
    typeof p.id !== 'number' ||
    !Number.isSafeInteger(p.id) ||
    p.id >= 0 ||
    !nonempty(p.name) ||
    !nonempty(p.nameEn) ||
    !nonempty(p.ability) ||
    typeof p.description !== 'string' ||
    !Number.isFinite(p.height) ||
    !Number.isFinite(p.weight) ||
    !Array.isArray(p.types) ||
    !p.types.length ||
    p.types.length > 2 ||
    !p.types.every((t) => typeof t === 'string' && Object.hasOwn(TYPE_MAP, t)) ||
    new Set(p.types).size !== p.types.length ||
    !p.stats ||
    !stats.every((k) => Number.isFinite(p.stats?.[k])) ||
    (p.imageUrl != null && typeof p.imageUrl !== 'string')
  )
    return false;
  if (p.isFusion && !p.imageUrl) {
    const parents = p.fusionParents;
    if (
      !parents ||
      !Number.isSafeInteger(parents.idA) ||
      !Number.isSafeInteger(parents.idB) ||
      (parents.imageUrlA != null && typeof parents.imageUrlA !== 'string') ||
      (parents.imageUrlB != null && typeof parents.imageUrlB !== 'string')
    )
      return false;
  }
  return true;
}
function unique<T extends Pokemon>(list: T[]) {
  const seen = new Set<number>();
  return list.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}
export const restoreCustom = (saved: Pokemon[]) => unique(saved.filter(isCustomPokemon));
// Keep the existing species ID and storage key. A form is a selection, not a
// second team member. Do not trust stale types or stats stored by older builds.
export type TeamMember = Pokemon & { formId?: BattleForm['id'] };
export function memberView(member: TeamMember) {
  const p = species.get(member.id) ?? member;
  const variant = member.formId == null ? undefined : battleForms(p).find((f) => f.id === member.formId);
  return {
    p,
    variant,
    key: rowKey(p, variant),
    name: displayNames(p, variant).full,
    types: variant?.types ?? p.types,
    stats: variant?.stats ?? p.stats,
  };
}
export function updateTeam(team: TeamMember[], p: Pokemon, variant?: BattleForm): TeamMember[] {
  const existing = team.find((m) => m.id === p.id);
  const member = variant ? { ...p, formId: variant.id } : p;
  if (!existing) return team.length < 6 ? [...team, member] : team;
  if (existing.formId === variant?.id) return team.filter((m) => m.id !== p.id);
  return team.map((m) => (m.id === p.id ? member : m));
}
export const restoreTeam = (saved: TeamMember[]) =>
  unique(
    saved.flatMap<TeamMember>((p) => {
      if (isCustomPokemon(p)) return [p];
      const match = species.get(p?.id);
      if (!match) return [];
      const variant = memberView(p).variant;
      return [variant ? { ...match, formId: variant.id } : match];
    }),
  ).slice(0, 6);
