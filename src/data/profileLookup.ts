import data from './profiles.json';
import type { Ability, Profile } from '../types/records';

const rows: Record<number, unknown> = data.extras;
export const abilityDescriptions: Record<string, string> = data.descriptions;

function isAbility(value: unknown): value is Ability {
  return Array.isArray(value) && typeof value[0] === 'string' && typeof value[1] === 'boolean';
}
export function profileOf(id: number): Profile | undefined {
  const row = rows[id];
  if (!Array.isArray(row)) return;
  const [category, description, abilities] = row;
  if (
    typeof category === 'string' &&
    typeof description === 'string' &&
    Array.isArray(abilities) &&
    abilities.every(isAbility)
  )
    return [category, description, abilities];
}
