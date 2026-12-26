import sharp from 'sharp';
import { writeFile, access, mkdir } from 'node:fs/promises';
const out = 'public/art';
await mkdir(out, { recursive: true });
async function read(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw Error(String(res.status));
  return Buffer.from(await res.arrayBuffer());
}
const hosts = [
  'https://raw.githubusercontent.com/PokeAPI/sprites/master',
  'https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master',
];
const jobs = Array.from({ length: 1025 }, (_, i) => i + 1);
let errors = [],
  bytes = 0,
  before = 0;
async function work() {
  while (jobs.length) {
    const id = jobs.shift(),
      filename = out + '/' + id + '.webp';
    try {
      await access(filename);
      continue;
    } catch {}
    for (let i = 0; i < 3; i++) {
      try {
        const src = await read(hosts[i % 2] + '/sprites/pokemon/other/official-artwork/' + id + '.png');
        const image = await sharp(src)
          .resize({ width: 272, withoutEnlargement: true })
          .webp({ quality: 82, effort: 4 })
          .toBuffer();
        if (image.length < 600) throw Error('small');
        await writeFile(filename, image);
        bytes += image.length;
        before += src.length;
        if (id % 100 === 0) console.log(id, bytes, before);
        break;
      } catch (e) {
        if (i === 2) errors.push([id, e.message]);
      }
    }
  }
}
await Promise.all(Array.from({ length: 6 }, work));
console.log({ errors, bytes, before });
if (errors.length) process.exitCode = 1;
