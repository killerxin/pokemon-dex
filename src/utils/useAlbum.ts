import { useEffect, useRef, useState } from 'react';
import type { Language, Page, Card } from '../types/card';
import { readCache, writeCache } from './cardStore';

const FRESH = 5 * 60_000;
const LIFETIME = 24 * 60 * 60_000;
const MAX_PAGES = 50; // same bound as /api/ptcg-search
type Snapshot = {
  scope: string;
  savedAt: number;
  pages: { page: number; list: Card[] }[];
  more: boolean;
};
type View = { cards: Card[]; more: boolean; busy: boolean; fallback?: Page['fallback']; error?: string };

function validCard(c: Card) {
  return (
    c &&
    typeof c.id === 'string' &&
    c.id.length > 0 &&
    typeof c.name === 'string' &&
    typeof c.number === 'string' &&
    typeof c.set === 'string' &&
    (!c.image || (typeof c.image === 'string' && /^(https?:\/\/|\/art\/)/.test(c.image))) &&
    [c.alias, c.setName, c.printedNumber, c.rarity].every((s) => s == null || typeof s === 'string')
  );
}
function usable(snapshot: Snapshot | undefined, scope: string): snapshot is Snapshot {
  return (
    !!snapshot &&
    snapshot.scope === scope &&
    Number.isFinite(snapshot.savedAt) &&
    Date.now() - snapshot.savedAt < LIFETIME &&
    snapshot.savedAt <= Date.now() &&
    typeof snapshot.more === 'boolean' &&
    Array.isArray(snapshot.pages) &&
    snapshot.pages.length > 0 &&
    snapshot.pages.length <= MAX_PAGES &&
    snapshot.pages.every((p, i) => p?.page === i + 1 && Array.isArray(p.list) && p.list.every(validCard))
  );
}
function view(snapshot: Snapshot, busy: boolean): View {
  const unique = new Map<string, Card>();
  for (const { list } of snapshot.pages) for (const c of list) if (!unique.has(c.id)) unique.set(c.id, c);
  return { cards: [...unique.values()], more: snapshot.more, busy };
}

// One atomic sequence per API version, species and region. Keeping the page
// numbers lets a failed traversal resume without appending a second provider.
const recent = new Map<string, Snapshot>();
function remember(row: Snapshot) {
  recent.delete(row.scope);
  recent.set(row.scope, row);
  if (recent.size > 6) recent.delete(recent.keys().next().value!);
}
function save(row: Snapshot) {
  const bytes = new TextEncoder().encode(JSON.stringify(row)).byteLength;
  if (bytes > 1024 * 1024) return;
  remember(row);
  void writeCache('albums', row.scope, row, bytes, row.savedAt + LIFETIME);
}

async function fetchPage(url: string, page: number, ctrl: AbortController) {
  // The server can try two providers in series before returning its response.
  const timeout = setTimeout(() => ctrl.abort(), 26_000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.headers.get('content-type')?.includes('application/json'))
      throw Error('卡库未连接，请使用带 API 的服务打开。');
    const data: Page & { error?: string } = await res.json();
    if (!res.ok) throw Error(typeof data?.error === 'string' ? data.error : '查询失败');
    if (
      !Array.isArray(data?.list) ||
      !data.list.every(validCard) ||
      typeof data.more !== 'boolean' ||
      data.error ||
      (data.more && page >= MAX_PAGES) ||
      (data.fallback !== undefined &&
        (page !== 1 || data.more || !['TCGdex', 'CardCorpus'].includes(data.fallback)))
    )
      throw Error('卡库未返回有效目录。');
    const policy = res.headers.get('cache-control') || '';
    const cacheable = !data.fallback && !/\b(no-cache|no-store|private)\b|\bmax-age\s*=\s*0\b/i.test(policy);
    return { data, cacheable };
  } catch (err) {
    if (ctrl.signal.aborted) throw Error('卡库响应超时。');
    if (err instanceof TypeError) throw Error('暂时无法连接卡库。');
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

type Job = { ctrl: AbortController; users: number; result: ReturnType<typeof fetchPage> };
const pending = new Map<string, Job>();
function request(scope: string, page: number) {
  const url = '/api/ptcg-search?' + scope + '&page=' + page;
  let job = pending.get(url);
  if (!job) {
    const ctrl = new AbortController();
    const result = fetchPage(url, page, ctrl).finally(() => {
      if (pending.get(url)?.ctrl === ctrl) pending.delete(url);
    });
    job = { ctrl, users: 0, result };
    pending.set(url, job);
  }
  const current = job;
  current.users++;
  return {
    result: current.result,
    release() {
      current.users--;
      setTimeout(() => {
        if (!current.users && pending.get(url) === current) {
          pending.delete(url);
          current.ctrl.abort();
        }
      }, 200);
    },
  };
}

// The parent keys Cards by species and language. A previous subscription can
// neither update the new screen nor write a late page into its snapshot.
export function useAlbum(id: number, language: Language) {
  const scope = new URLSearchParams({ v: '3', id: String(id), region: language }).toString();
  const [state, set] = useState<View>(() => {
    const row = recent.get(scope);
    return usable(row, scope)
      ? view(row, row.more || Date.now() - row.savedAt >= FRESH)
      : { cards: [], busy: true, more: false };
  });
  const hasRows = useRef(state.cards.length > 0);
  const [attempt, refresh] = useState(0);
  useEffect(() => {
    let active = true;
    let inFlight: ReturnType<typeof request> | undefined;
    async function load() {
      let previous = recent.get(scope);
      if (!usable(previous, scope)) previous = await readCache<Snapshot>('albums', scope);
      if (!active) return;
      if (!usable(previous, scope)) previous = undefined;
      const fresh = previous && Date.now() - previous.savedAt < FRESH;
      if (previous) {
        hasRows.current = true;
        remember(previous);
        const ready = !attempt && fresh && !previous.more;
        set(view(previous, !ready));
        if (ready) return;
      } else {
        set((s) => ({ ...s, busy: true, error: undefined }));
      }

      // Keep an existing complete or stale snapshot intact throughout a
      // refresh. A cold start can publish each primary page as soon as it lands.
      const resume = previous?.more && fresh;
      // Also protect an in-memory fallback (no-store) across empty first pages.
      const keep = hasRows.current && !resume;
      let pages = resume ? previous!.pages : [];
      let persist = true;
      for (;;) {
        const page = pages.length + 1;
        inFlight = request(scope, page);
        const { data, cacheable } = await inFlight.result;
        inFlight = undefined;
        if (!active) return;
        if (data.fallback) {
          if (keep) throw Error('主卡库暂时不可用。');
          hasRows.current = data.list.length > 0;
          set({ cards: data.list, more: false, busy: false, fallback: data.fallback });
          return;
        }
        persist &&= cacheable;
        pages = [...pages, { page, list: data.list }];
        if (!data.more && keep && !pages.some((p) => p.list.length)) throw Error('卡库未返回记录。');
        if (!keep || !data.more) {
          const row = { scope, pages, savedAt: Date.now(), more: data.more };
          const next = view(row, data.more);
          hasRows.current = next.cards.length > 0;
          set(next);
          if (persist && hasRows.current) save(row);
        }
        if (!data.more) return;
      }
    }
    const online = () => refresh((n) => n + 1);
    load().catch((err) => {
      if (!active) return;
      set((s) => ({ ...s, busy: false, error: err.message || '暂时无法连接卡库。' }));
      window.addEventListener('online', online, { once: true });
    });
    return () => {
      active = false;
      inFlight?.release();
      window.removeEventListener('online', online);
    };
  }, [scope, attempt]);
  return { ...state, retry: () => refresh((n) => n + 1) };
}
