import records from './evolutions.json';
import { species } from './pokemon';
import { formsOf, type DexForm } from './dex';

type Edge = [number, number, number, number, string[]];
const rows = records as Edge[];
const parents = new Map(rows.map(([from, , to]) => [to, from]));
function rootOf(id: number): number {
  const parent = parents.get(id);
  return parent ? rootOf(parent) : id;
}
function member(id: number, formId: number) {
  const p = species.get(id)!;
  const form = formId ? formsOf(p).find((f) => f.id === formId) : undefined;
  if (formId && !form) throw Error('Unknown form ' + formId);
  return { p, form };
}
function region(f?: DexForm) {
  if (f?.kind !== 'regional') return;
  return ['阿罗拉', '伽勒尔', '洗翠', '帕底亚'].find((name) => f.label.includes(name));
}
const children = new Map<number, Edge[]>();
for (const row of rows) {
  const entries = children.get(row[0]) ?? [];
  entries.push(row);
  children.set(row[0], entries);
}
export function familyOf(id: number) {
  const root = rootOf(id);
  const members = new Set<number>();
  const paths: {
    from: ReturnType<typeof member>;
    to: ReturnType<typeof member>;
    conditions: string[];
    region?: string;
  }[] = [];
  function walk(parent: number) {
    if (members.has(parent)) return;
    members.add(parent);
    for (const [a, af, b, bf, conditions] of children.get(parent) ?? []) {
      const from = member(a, af),
        to = member(b, bf);
      paths.push({ from, to, conditions, region: region(from.form) ?? region(to.form) });
      walk(b);
    }
  }
  walk(root);
  return { paths, members: [...members].map((n) => species.get(n)!) };
}
