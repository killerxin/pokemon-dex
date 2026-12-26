import { species, TYPE_MAP } from '../data/pokemon';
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
function unique(list: Pokemon[]) {
  const seen = new Set<number>();
  return list.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}
export const restoreCustom = (saved: Pokemon[]) => unique(saved.filter(isCustomPokemon));
export const restoreTeam = (saved: Pokemon[]) =>
  unique(
    saved.flatMap((p) => {
      if (isCustomPokemon(p)) return [p];
      const match = species.get(p?.id);
      return match ? [match] : [];
    }),
  ).slice(0, 6);
