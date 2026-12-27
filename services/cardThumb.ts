import type { Request, Response } from 'express';
import sharp from 'sharp';
import { csImage } from './cards.js';

const cache = new Map<string, { bytes: Buffer; expires: number }>();
const pending = new Map<string, Promise<Buffer>>();
const maxBytes = 5 * 1024 * 1024;

async function thumbnail(url: string) {
  const res = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(9500) });
  if (
    !res.ok ||
    !res.headers.get('content-type')?.startsWith('image/') ||
    Number(res.headers.get('content-length')) > maxBytes ||
    !res.body
  )
    throw Error('No card image');
  const reader = res.body.getReader();
  const blocks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > maxBytes) {
      await reader.cancel();
      throw Error('Image too large');
    }
    blocks.push(value);
  }
  const bytes = await sharp(Buffer.concat(blocks), { limitInputPixels: 12000000 })
    .resize({ width: 260, withoutEnlargement: true })
    .webp({ quality: 77, effort: 2 })
    .toBuffer();
  if (cache.size >= 240) {
    const oldest = cache.keys().next();
    if (!oldest.done) cache.delete(oldest.value);
  }
  cache.set(url, { bytes, expires: Date.now() + 3600000 });
  return bytes;
}
// Keep the response surface compatible with both Express and Vercel Node functions.
type ThumbResponse = Pick<Response, 'status' | 'redirect' | 'setHeader' | 'send'>;

export async function cardThumb(req: Request, res: ThumbResponse) {
  const key = typeof req.query.key === 'string' ? req.query.key : '';
  const [set, number] = key.split(':');
  const url = key.length <= 90 && key === set + ':' + number && csImage(set, number);
  if (req.method !== 'GET' || !url) {
    res.status(400).end();
    return;
  }
  const existing = cache.get(url);
  let bytes = existing && existing.expires > Date.now() ? existing.bytes : undefined;
  try {
    if (!bytes) {
      let job = pending.get(url);
      if (!job) {
        if (pending.size >= 24) {
          res.redirect(302, url);
          return;
        }
        job = thumbnail(url).finally(() => pending.delete(url));
        pending.set(url, job);
      }
      bytes = await job;
    }
  } catch {
    // Original public image remains usable if the encoder is unavailable.
    res.redirect(302, url);
    return;
  }
  res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400');
  res.setHeader('Content-Type', 'image/webp');
  res.send(bytes);
}
