// Optional local variants. Concurrency is bounded so refreshes can resume.
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { mkdir, access, writeFile } from 'node:fs/promises';
const jobs = [],
  errors = [];
const raw = 'https://raw.githubusercontent.com/PokeAPI/',
  cdn = 'https://cdn.jsdelivr.net/gh/PokeAPI/';
for (const mode of ['cries', 'pixel', 'shiny', 'pixel-shiny', 'forms']) {
  await mkdir('public/' + mode, { recursive: true });
  const start = mode === 'forms' ? 10001 : 1,
    end = mode === 'forms' ? 10326 : 1025;
  for (let id = start; id <= end; id++) jobs.push([id, mode]);
}
let processed = 0;
async function worker() {
  while (jobs.length) {
    const [id, mode] = jobs.shift();
    const cry = mode === 'cries',
      pixel = mode.startsWith('pixel');
    const filename = 'public/' + mode + '/' + id + (cry ? '.mp3' : pixel ? '.png' : '.webp');
    try {
      await access(filename);
      continue;
    } catch {}
    const asset = cry
      ? 'cries/main/cries/pokemon/latest/' + id + '.ogg'
      : 'sprites/master/sprites/pokemon/' +
        (pixel ? '' : 'other/official-artwork/') +
        (mode.includes('shiny') ? 'shiny/' : '') +
        id +
        '.png';
    const urls = [raw + asset, cdn + asset.replace(/\/(master|main)\//, '@$1/')];
    if (mode === 'forms') urls.push(raw + asset.replace('other/official-artwork/', ''));
    if (id === 10264 || id === 10268) {
      const sv = 'sprites/master/sprites/pokemon/versions/generation-ix/scarlet-violet/';
      urls.unshift(raw + sv + id + '.webp', raw + sv + 'icons/' + id + '.png');
    }
    if (id === 10266 || id === 10270)
      urls.push(
        'https://www.pokemon.co.jp/ex/sv/assets/img/story/sc/220803_04/story_img_0' +
          (id === 10266 ? 8 : 9) +
          '.jpg',
      );
    for (const url of urls) {
      try {
        const r = await fetch(url, { signal: AbortSignal.timeout(12000) });
        if (!r.ok) throw Error(String(r.status));
        const bytes = Buffer.from(await r.arrayBuffer());
        if (
          cry
            ? !r.headers.get('content-type')?.startsWith('audio/')
            : !r.headers.get('content-type')?.startsWith('image/')
        )
          throw Error('format');
        const mp3 = cry && bytes[0] === 255 && bytes[1] === 251;
        const audio =
          cry && !mp3
            ? execFileSync(
                process.env.FFMPEG || 'ffmpeg',
                [
                  '-loglevel',
                  'error',
                  '-i',
                  'pipe:0',
                  '-c:a',
                  'libmp3lame',
                  '-b:a',
                  '96k',
                  '-f',
                  'mp3',
                  'pipe:1',
                ],
                { input: bytes },
              )
            : bytes;
        await writeFile(
          filename,
          cry || pixel
            ? audio
            : await sharp(bytes)
                .resize({ width: 272, withoutEnlargement: true })
                .webp({ quality: 82 })
                .toBuffer(),
        );
        if (++processed % 500 === 0) console.log('ready', processed);
        break;
      } catch (e) {
        if (url === urls.at(-1)) errors.push([id, mode, e.message]);
      }
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
console.log('processed', processed, 'unavailable', errors.length, errors.slice(0, 15));
await writeFile('.cache/unavailable.json', JSON.stringify(errors));
