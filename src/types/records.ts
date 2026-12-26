// Build-time JSON tables. Numeric keys are written as strings in JSON.
export type Ability = [name: string, hidden: boolean];
export type Profile = [category: string, description: string, abilities: Ability[]];
export type Move = [move: number, method: number, level: number];
export type Learnsets = Record<string, Move[]>;
export type MoveCatalog = {
  games: Record<string, string>;
  skills: Record<number, string[]>;
};
