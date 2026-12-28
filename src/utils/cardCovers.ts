import type { Card, Language } from '../types/card';
import { dropCache, readCache, writeCache } from './cardStore';

const MAX_SIZE = 256 * 1024;
const WEEK = 7 * 86400 * 1000;
const CACHE_VERSION = 1;

// Only known small variants may enter the persistent cache. In particular, the
// CS endpoint can redirect to a multi-megabyte original when its encoder is busy.
export function thumbnail(card: Card) {
  const url = card.image;
  if (!url) return;
  if (url.startsWith('https://tcg.mik.moe/')) return '/api/ptcg-thumb?key=' + encodeURIComponent(card.id);
  if (url.startsWith('https://img.cardcorpus.com/s1/960/')) return url.replace('/s1/960/', '/s1/240/');
  if (url.startsWith('https://assets.tcgdex.net/') && url.endsWith('/high.webp'))
    return url.replace(/\/high\.webp$/, '/low.webp');
}

export function coverKey(id: number, language: Language, card: Card, url: string) {
  return JSON.stringify([CACHE_VERSION, id, language, card.id, url]);
}

function expiry(headers: Headers, url: string) {
  const policy = headers.get('cache-control') || '';
  if (/\b(no-store|no-cache|private)\b/i.test(policy) || headers.get('vary') === '*') return 0;
  const now = Date.now();
  const date = Date.parse(headers.get('date') || '') || now;
  const age = Math.max(0, Number(headers.get('age')) * 1000, now - date);
  const maxAge = policy.match(/(?:^|,)\s*max-age\s*=\s*"?(\d+)/i);
  const lifetime = maxAge ? Number(maxAge[1]) * 1000 : Date.parse(headers.get('expires') || '') - date;
  return now + Math.min(url.startsWith('/api/') ? 86400 * 1000 : WEEK, lifetime - age);
}

// WebKit private browsing can abort an otherwise valid IDB transaction when
// storing a Blob. Keep just the MIME type and bounded bytes on disk.
type Cover = { bytes: ArrayBuffer; type: string };
function usable(cover: Cover) {
  return (
    cover.bytes instanceof ArrayBuffer &&
    cover.bytes.byteLength > 0 &&
    cover.bytes.byteLength <= MAX_SIZE &&
    /^image\/(webp|avif|jpeg|png)$/i.test(cover.type)
  );
}

function asBlob({ bytes, type }: Cover) {
  return new Blob([bytes], { type });
}

// Limit network work, but don't queue local hits behind slow remote requests.
const waiting: (() => void)[] = [];
let active = 0;
async function download(url: string, priority: boolean, signal: AbortSignal) {
  if (active >= 8) {
    await new Promise<void>((resolve) => {
      const start = () => {
        signal.removeEventListener('abort', cancel);
        resolve();
      };
      const cancel = () => {
        waiting.splice(waiting.indexOf(start), 1);
        resolve();
      };
      if (priority) waiting.unshift(start);
      else waiting.push(start);
      signal.addEventListener('abort', cancel, { once: true });
    });
  }
  if (signal.aborted) return;
  active++;
  try {
    const res = await fetch(url, {
      signal,
      credentials: 'omit',
      redirect: 'manual',
      priority: priority ? 'high' : 'auto',
    });
    if (res.status !== 200 || Number(res.headers.get('content-length')) > MAX_SIZE) {
      await res.body?.cancel();
      return;
    }
    const type = res.headers.get('content-type')?.split(';')[0].trim() || '';
    const cover = { type, bytes: await res.arrayBuffer() };
    if (usable(cover)) return { cover, expiresAt: expiry(res.headers, url) };
  } finally {
    active--;
    waiting.shift()?.();
  }
}

async function load(key: string, url: string, priority: boolean, controller: AbortController) {
  const { signal } = controller;
  const cached = await readCache<Cover>('covers', key).catch(() => undefined);
  if (signal.aborted) return;
  if (cached && usable(cached)) return asBlob(cached);
  const timeout = setTimeout(() => controller.abort(), 14000);
  try {
    const result = await download(url, priority, signal);
    if (!result || signal.aborted) return;
    const { cover, expiresAt } = result;
    if (expiresAt > Date.now())
      void writeCache('covers', key, cover, cover.bytes.byteLength, expiresAt).catch(() => {});
    return asBlob(cover);
  } catch {
    // Cross-origin servers may serve images without CORS. Leave their caching
    // to the browser instead of persisting an opaque response.
    if (!signal.aborted && navigator.onLine && url.startsWith('https://')) return url;
  } finally {
    clearTimeout(timeout);
  }
}

type Job = { result: ReturnType<typeof load>; controller: AbortController; users: number };
const pending = new Map<string, Job>();

export function requestCover(key: string, url: string, priority: boolean) {
  let job = pending.get(key);
  if (!job) {
    const controller = new AbortController();
    const result = load(key, url, priority, controller).finally(() => {
      if (pending.get(key)?.controller === controller) pending.delete(key);
    });
    job = { controller, result, users: 0 };
    pending.set(key, job);
  }
  const current = job;
  current.users++;
  return {
    result: current.result,
    release() {
      current.users--;
      // A StrictMode remount or an immediate grid-to-viewer handoff can reuse the job.
      queueMicrotask(() => {
        if (!current.users && pending.get(key) === current) {
          pending.delete(key);
          current.controller.abort();
        }
      });
    },
  };
}

export function forgetCover(key: string) {
  void dropCache('covers', key).catch(() => {});
}
