/**
 * Generate alternate-form data (regional forms + Gigantamax + other forms) for
 * every Pokémon, sourced from PokeAPI. Output: src/data/forms.ts
 *   export const POKEMON_FORMS: { [id: number]: FormVariant[] }
 *
 * For each species we read `varieties` (non-default entries) — these carry
 * numeric Pokémon ids that may be regional forms, Gigantamax, or other forms
 * (Mega evolutions are EXCLUDED here since they are handled separately). We
 * fetch each `pokemon/{id}` to capture the official artwork, types, stats,
 * height/weight and ability of the form. Build-time, token-free step.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'src', 'data', 'forms.ts');
const MAX_ID = 1025;
const CONCURRENCY = 16;
const RETRIES = 4;

type FormType = 'gmax' | 'alolan' | 'galarian' | 'hisuian' | 'paldean' | 'form';

function classifyForm(name: string): FormType {
  const n = name.toLowerCase();
  if (n.endsWith('-gmax')) return 'gmax';
  if (n.includes('-alola')) return 'alolan';
  if (n.includes('-galar')) return 'galarian';
  if (n.includes('-hisui')) return 'hisuian';
  if (n.includes('-paldea')) return 'paldean';
  return 'form';
}

function formLabelZh(name: string, type: FormType): string {
  switch (type) {
    case 'gmax': return '极巨化';
    case 'alolan': return '阿罗拉形态';
    case 'galarian': return '伽勒尔形态';
    case 'hisuian': return '洗翠形态';
    case 'paldean': return '帕底亚形态';
    default: {
      const tail = name.split('-').slice(1).join(' ');
      return tail ? tail.replace(/\b\w/g, c => c.toUpperCase()) : '特殊形态';
    }
  }
}

function cap(t: string): string {
  return t.charAt(0).toUpperCase() + t.slice(1);
}

async function fetchJson(url: string): Promise<any | null> {
  let lastErr: unknown = null;
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'pokemon-dex-gen/1.0' } });
      if (r.status === 429) { await new Promise(res => setTimeout(res, 800 * (attempt + 1))); lastErr = '429'; continue; }
      if (!r.ok) return null;
      return await r.json();
    } catch (e) {
      lastErr = e;
      await new Promise(res => setTimeout(res, 500 * (attempt + 1)));
    }
  }
  console.error(`fetch failed ${url} (${String(lastErr)})`);
  return null;
}

async function runPool(tasks: (() => Promise<void>)[]) {
  let idx = 0;
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (idx < tasks.length) { const cur = idx++; await tasks[cur](); }
  });
  await Promise.all(workers);
}

async function main() {
  // Pass 1: enumerate non-default variety numeric ids per species
  const varietyIds: { [id: number]: number[] } = {};
  const speciesTasks: (() => Promise<void>)[] = [];
  for (let id = 1; id <= MAX_ID; id++) {
    speciesTasks.push(async () => {
      const sp = await fetchJson(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
      if (!sp || !sp.varieties) return;
      const ids: number[] = [];
      for (const v of sp.varieties) {
        if (v.is_default) continue;
        const vid = parseInt((v.pokemon.url as string).split('/').filter(Boolean).pop()!, 10);
        if (!Number.isNaN(vid)) ids.push(vid);
      }
      if (ids.length) varietyIds[id] = ids;
    });
  }
  await runPool(speciesTasks);

  // Pass 2: fetch each variety's pokemon data and build the variant
  const out: { [id: number]: any[] } = {};
  const formTasks: (() => Promise<void>)[] = [];
  for (const id of Object.keys(varietyIds).map(Number)) {
    for (const vid of varietyIds[id]) {
      formTasks.push(async () => {
        const j = await fetchJson(`https://pokeapi.co/api/v2/pokemon/${vid}`);
        if (!j) return;
        const name: string = j.name || '';
        // Skip Mega evolutions — handled separately by megaEvolutions
        if (name.toLowerCase().includes('mega')) return;
        // Skip cosmetic Pikachu outfits (cap/partner/star/etc. — purely decorative
        // and would flood the switcher). Pikachu has no real regional form, so keep
        // only its Gigantamax variant.
        if (name.toLowerCase().startsWith('pikachu-') && !name.toLowerCase().endsWith('-gmax')) return;

        const type = classifyForm(name);
        const oa = j.sprites?.other?.['official-artwork'];
        // Some forms (e.g. Koraidon/Miraidon ride builds) have NO sprite at all in
        // PokeAPI — they are visually identical to the base species. Fall back to
        // the base species' official artwork so the switcher always has an image.
        const baseArt = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
        const baseShinyArt = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${id}.png`;
        const img: string = oa?.front_default || j.sprites?.front_default || baseArt;
        const shiny: string = oa?.front_shiny || j.sprites?.front_shiny || baseShinyArt;
        const types = (j.types || []).map((t: any) => cap(t.type.name));
        const statMap: any = { hp: 'hp', attack: 'attack', defense: 'defense', 'special-attack': 'spAtk', 'special-defense': 'spDef', speed: 'speed' };
        const stats: any = { hp: 0, attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0 };
        for (const s of (j.stats || [])) {
          const key = statMap[s.stat.name];
          if (key) stats[key] = s.base_stat;
        }
        const ability: string = j.abilities?.[0]?.ability?.name || '';
        const nameEn = name.split('-').map(cap).join(' ');
        const variant = {
          slug: name,
          formType: type,
          formLabelZh: formLabelZh(name, type),
          nameEn,
          imageUrl: img,
          shinyImageUrl: shiny,
          types,
          stats,
          height: (j.height || 0) / 10,
          weight: (j.weight || 0) / 10,
          ability,
        };
        if (!out[id]) out[id] = [];
        out[id].push(variant);
      });
    }
  }
  await runPool(formTasks);

  const lines: string[] = [];
  lines.push('// AUTO-GENERATED by scripts/gen-forms.ts');
  lines.push('// Alternate forms (regional + Gigantamax + other) sourced from PokeAPI.');
  lines.push('// Mega evolutions are excluded (handled via megaEvolutions).');
  lines.push('// Do NOT edit by hand — re-run the generator to refresh.');
  lines.push("import { FormVariant } from '../types/pokemon';");
  lines.push('export const POKEMON_FORMS: { [id: number]: FormVariant[] } = {');
  for (const id of Object.keys(out).map(Number).sort((a, b) => a - b)) {
    if (!out[id].length) continue;
    lines.push(`  ${id}: [`);
    for (const v of out[id]) {
      const typesArr = '[' + v.types.map((t: string) => `'${t}'`).join(', ') + ']';
      const statsObj = `{ hp: ${v.stats.hp}, attack: ${v.stats.attack}, defense: ${v.stats.defense}, spAtk: ${v.stats.spAtk}, spDef: ${v.stats.spDef}, speed: ${v.stats.speed} }`;
      lines.push(`    { slug: '${v.slug}', formType: '${v.formType}', formLabelZh: '${v.formLabelZh}', nameEn: '${v.nameEn}', imageUrl: '${v.imageUrl}', shinyImageUrl: '${v.shinyImageUrl}', types: ${typesArr}, stats: ${statsObj}, height: ${v.height}, weight: ${v.weight}, ability: '${v.ability}' },`);
    }
    lines.push('  ],');
  }
  lines.push('};');
  lines.push('');

  fs.writeFileSync(OUT, lines.join('\n'), 'utf8');
  const total = Object.values(out).reduce((s, a) => s + a.length, 0);
  console.log(`Wrote ${Object.keys(out).length} species / ${total} forms to ${OUT}`);
}

main();
