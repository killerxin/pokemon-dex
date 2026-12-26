export const languages = { CS: '简中', TC: '繁中', JA: '日文', EN: '英文' } as const;
export type Language = keyof typeof languages;
export interface Card {
  id: string;
  name: string;
  alias?: string;
  set: string;
  setName?: string;
  number: string;
  printedNumber?: string;
  image?: string;
  rarity?: string;
}
export interface Printing extends Card {
  source: string;
  textUnavailable?: boolean;
  hp?: number;
  artist?: string;
  description?: string;
  released?: string;
  stage?: string;
  element?: string;
  weakness?: string;
  resistance?: string;
  retreat?: number;
}
export interface Page {
  list: Card[];
  more: boolean;
  fallback?: 'TCGdex' | 'CardCorpus';
}
