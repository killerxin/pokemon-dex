import sharp from 'sharp';
import { writeFile, mkdir } from 'node:fs/promises';
await mkdir('.cache', { recursive: true });
const officialPikachu = new Map(
  ['windychu', 'wavychu'].map((name, i) => [
    'https://windswaves.pokemon.com/_images/feb_27_2026/pikachu_' + (i + 1) + '.png',
    name,
  ]),
);
await mkdir('public/forms', { recursive: true });
async function run(file) {
  const url = file.startsWith('http')
    ? file
    : 'https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/' + file + '.csv';
  const fallback = url.replace(
    'raw.githubusercontent.com/PokeAPI/pokeapi/master/',
    'cdn.jsdelivr.net/gh/PokeAPI/pokeapi@master/',
  );
  let r = await fetch(url, { signal: AbortSignal.timeout(60000) });
  if (!r.ok) r = await fetch(fallback, { signal: AbortSignal.timeout(60000) });
  if (!r.ok) throw Error(url + ' ' + r.status);
  const bytes = Buffer.from(await r.arrayBuffer());
  if (officialPikachu.has(file)) {
    const meta = await sharp(bytes).metadata();
    if (!meta.hasAlpha || meta.format !== 'png') throw Error('Unexpected image: ' + url);
    await writeFile('public/forms/' + officialPikachu.get(file) + '.png', bytes);
  } else if (file.startsWith('http')) {
    const key = ['browt', 'pombon', 'gecqua'][Number(url.slice(-5, -4)) - 1];
    await sharp(bytes)
      .resize(360)
      .webp({ quality: 88 })
      .toFile('public/art/' + key + '.webp');
  } else {
    await writeFile('.cache/' + file + '.csv', bytes);
  }
  console.log(file, bytes.length);
}
const jobs =
  process.argv.length > 2
    ? process.argv.slice(2)
    : [1, 2, 3]
        .map((n) => 'https://www.pokemon.co.jp/ex/winds_waves/images/image_10' + n + '.png')
        .concat([
          ...officialPikachu.keys(),
          'pokemon_dex_numbers',
          'pokemon_evolution',
          'item_names',
          'pokemon',
          'pokemon_species',
          'pokemon_types',
          'pokemon_stats',
          'pokemon_species_names',
          'pokemon_form_names',
          'pokemon_forms',
          'moves',
          'move_names',
          'pokemon_abilities',
          'ability_names',
          'version_groups',
          'pokemon_moves',
        ]);
async function worker() {
  while (jobs.length) await run(jobs.shift()).catch((e) => console.error(e.message));
}
await Promise.all([worker(), worker(), worker()]);
