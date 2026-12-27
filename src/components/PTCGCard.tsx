import { memo, useEffect, useState, useLayoutEffect, useMemo, useRef } from 'react';
import { ExternalLink, ChevronLeft, ChevronRight, Grid2x2, ImageOff, X } from 'lucide-react';
import { languages, type Language, type Card, type Printing, type Page } from '../types/card';
import type { Pokemon } from '../types/pokemon';

async function get<T>(url: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.headers.get('content-type')?.includes('application/json'))
    throw Error('卡库未连接，请使用带 API 的服务打开。');
  const result = await res.json();
  if (!res.ok) throw Error(result.error || '查询失败');
  return result;
}
// Hundreds of printings can share one scroll container. Watch only covers
// whose thumbnails have not been requested yet, and detach when the grid unmounts.
const observers = new WeakMap<Element, { observer: IntersectionObserver; jobs: Map<Element, () => void> }>();
function onApproach(el: Element, reveal: () => void) {
  const root = el.closest('.sheet-body');
  if (!root) {
    reveal();
    return;
  }
  let group = observers.get(root);
  if (!group) {
    const jobs = new Map<Element, () => void>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) jobs.get(entry.target)?.();
      },
      { root, rootMargin: '120px 0px' },
    );
    group = { observer, jobs };
    observers.set(root, group);
  }
  const { observer, jobs } = group;
  jobs.set(el, reveal);
  observer.observe(el);
  return () => {
    observer.unobserve(el);
    jobs.delete(el);
    if (!jobs.size) {
      observer.disconnect();
      observers.delete(root);
    }
  };
}
function Face({
  card,
  small = false,
  priority = false,
}: {
  card: Card;
  small?: boolean;
  priority?: boolean;
}) {
  const [miss, set] = useState('');
  const box = useRef<HTMLSpanElement>(null);
  const [visible, show] = useState(!small || priority || !('IntersectionObserver' in window));
  useEffect(() => {
    if (visible || !box.current || !card.image) return;
    return onApproach(box.current, () => show(true));
  }, [visible, card.image]);
  const thumb = card.image?.startsWith('https://tcg.mik.moe/')
    ? '/api/ptcg-thumb?key=' + encodeURIComponent(card.id)
    : card.image?.replace('/high.webp', '/low.webp').replace('/s1/960/', '/s1/240/');
  const url = small && miss !== thumb ? thumb : card.image;
  return (
    <span className="face-wrap" ref={box}>
      {!url || miss === card.image ? (
        <span className="missing">
          <ImageOff size={20} />
          暂无卡图
        </span>
      ) : (
        visible && (
          <img
            alt={small ? '' : card.name + ' ' + card.set + ' ' + card.number}
            decoding="async"
            width="245"
            height="337"
            fetchPriority={priority ? 'high' : 'auto'}
            src={url}
            onError={() => set(url)}
          />
        )
      )}
    </span>
  );
}
function CardViewer({
  id,
  language,
  rows,
  index,
  select,
  close,
}: {
  id: number;
  language: Language;
  rows: Card[];
  index: number;
  select: (id: string) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const first = index === 0,
    last = index === rows.length - 1;
  useLayoutEffect(() => {
    const el = dialog.current!;
    const sheet = el.closest('.sheet-body')!;
    const offset = sheet.scrollTop;
    el.showModal();
    return () => {
      el.close();
      sheet.scrollTop = offset;
    };
  }, []);
  useLayoutEffect(() => {
    const el = dialog.current;
    el?.scrollTo(0, 0);
    // A disabled edge arrow loses focus. Keep subsequent keys in this dialog.
    if (el?.open && (!el.contains(document.activeElement) || document.activeElement?.matches(':disabled')))
      el.focus({ preventScroll: true });
  }, [index]);
  const step = (delta: number) => {
    const next = rows[index + delta];
    if (next) select(next.id);
  };
  return (
    <dialog
      ref={dialog}
      className="card-viewer"
      aria-label="卡牌详情"
      onCancel={(e) => {
        e.preventDefault();
        e.stopPropagation();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          e.stopPropagation();
          step(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div className="viewer-body">
        <div className="viewer-tools">
          <button className="link" aria-label="返回卡册" onClick={close}>
            <Grid2x2 size={17} />
            <span>返回卡册</span>
          </button>
          <div className="viewer-nav">
            <button aria-label="上一张" className="icon" disabled={first} onClick={() => step(-1)}>
              <ChevronLeft size={18} />
            </button>
            <span aria-live="polite">
              {index + 1} / {rows.length}
            </span>
            <button aria-label="下一张" className="icon" disabled={last} onClick={() => step(1)}>
              <ChevronRight size={18} />
            </button>
          </div>
          <button className="icon" aria-label="关闭卡牌" onClick={close}>
            <X size={19} />
          </button>
        </div>
        <Print key={rows[index].id} id={id} language={language} card={rows[index]} />
      </div>
    </dialog>
  );
}
function Print({ id, language, card }: { id: number; language: Language; card: Card }) {
  const [data, set] = useState<Printing | null>(null),
    [error, fail] = useState(''),
    [retry, refresh] = useState(0);
  useEffect(() => {
    const ctrl = new AbortController();
    fail('');
    get<Printing>(
      '/api/ptcg-detail?v=3&' + new URLSearchParams({ id: String(id), region: language, key: card.id }),
      ctrl.signal,
    )
      .then((d) => {
        if (d.id !== card.id || d.name !== card.name || d.number !== card.number || d.set !== card.set)
          throw Error('卡面与详情不一致，已停止显示。');
        if (!ctrl.signal.aborted) set(d);
      })
      .catch((e) => {
        if (!ctrl.signal.aborted) fail(e.message);
      });
    return () => ctrl.abort();
  }, [id, language, card, retry]);
  const front = data ?? card;
  const issue = error || (data?.textUnavailable ? '卡面文字暂时无法加载。' : '');
  return (
    <div className="printing">
      <div className="face">
        {front.image ? (
          <a href={front.image} target="_blank" rel="noreferrer" aria-label="放大卡图">
            <Face card={front} priority />
          </a>
        ) : (
          <Face card={front} />
        )}
      </div>
      <section>
        <div className="split">
          {data ? <h3>{data.name}</h3> : <b>{card.name}</b>}
          {data?.hp != null && <b>HP {data.hp}</b>}
        </div>
        <p>
          {front.setName} {front.set} · {front.printedNumber || front.number || '无编号'} {front.rarity}
        </p>
        {issue ? (
          <p role="alert">
            {issue}{' '}
            <button
              className="link"
              onClick={() => {
                set(null);
                refresh(retry + 1);
              }}
            >
              重试
            </button>
          </p>
        ) : (
          !data && <p role="status">正在核对卡号…</p>
        )}
        {data && (
          <>
            <p>{[data.element, data.stage, data.released].filter(Boolean).join(' · ')}</p>
            {!issue && <p className="card-text">{data.description || '卡库未提供文字详情，请查阅卡面。'}</p>}
            <p>
              {[
                data.weakness && '弱点 ' + data.weakness,
                data.resistance && '抵抗 ' + data.resistance,
                data.retreat != null && '撤退 ' + data.retreat,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
            {data.artist && <p>插画　{data.artist}</p>}
            <a href={data.source} className="link" target="_blank" rel="noreferrer">
              {data.source.startsWith('https://pokemon.cardcorpus.com/')
                ? 'CardCorpus'
                : language === 'CS'
                  ? 'Cryst 卡牌数据库'
                  : 'TCGdex'}
              <ExternalLink size={14} />
            </a>
          </>
        )}
      </section>
    </div>
  );
}
type Order = 'default' | 'set' | 'number' | 'rarity';
const collator = new Intl.Collator('zh-Hans', { numeric: true, sensitivity: 'base' });
const normalize = (s: string) => s.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
function searchText(c: Card) {
  return normalize(
    [
      c.name,
      c.alias,
      c.set,
      c.setName,
      c.number || '无编号',
      c.printedNumber,
      c.rarity,
      c.set + '-' + c.number,
      c.set + ':' + c.number,
      c.set + ' ' + c.number,
    ]
      .filter(Boolean)
      .join('\n'),
  );
}
const CardGrid = memo(function CardGrid({ rows, select }: { rows: Card[]; select: (key: string) => void }) {
  return (
    <div className="card-grid">
      {rows.map((card, i) => {
        const number = card.number || '无编号';
        return (
          <button
            className="card-cover"
            key={card.id}
            aria-label={'查看卡牌 ' + card.name + ' ' + card.set + ' ' + number}
            title={[card.name, card.setName, card.set, card.printedNumber || number, card.rarity]
              .filter(Boolean)
              .join(' · ')}
            onClick={() => select(card.id)}
            aria-haspopup="dialog"
          >
            <Face card={card} small priority={i < 3} />
            <span className="card-name">{card.name}</span>
            <span className="card-index">
              {card.set} · {number}
            </span>
            {card.rarity && card.rarity !== '无标记' && card.rarity.length <= 4 && (
              <span className="rarity">{card.rarity}</span>
            )}
          </button>
        );
      })}
    </div>
  );
});
function Cards({
  id,
  language,
  changeLanguage,
}: {
  id: number;
  language: Language;
  changeLanguage: (language: Language) => void;
}) {
  const [order, sort] = useState<Order>('default');
  const [fallback, setFallback] = useState<Page['fallback']>();
  const [cards, update] = useState<Card[]>([]),
    [selected, select] = useState('');
  const [page, next] = useState(1),
    [more, show] = useState(false),
    [busy, load] = useState(true);
  const [error, fail] = useState(''),
    [retry, refresh] = useState(0),
    [query, search] = useState('');
  useEffect(() => {
    const ctrl = new AbortController();
    load(true);
    fail('');
    get<Page>(
      '/api/ptcg-search?v=3&' + new URLSearchParams({ id: String(id), region: language, page: String(page) }),
      ctrl.signal,
    )
      .then((d) => {
        if (ctrl.signal.aborted) return;
        if (!Array.isArray(d.list) || typeof d.more !== 'boolean') throw Error('卡库未返回有效目录。');
        if (page === 1) setFallback(d.fallback);
        update((prev) => {
          const unique = new Map((page === 1 ? [] : prev).map((c) => [c.id, c]));
          for (const c of d.list) if (!unique.has(c.id)) unique.set(c.id, c);
          return [...unique.values()];
        });
        // Load only the index in the background. Covers still load on demand.
        show(d.more);
        if (d.more) next(page + 1);
        else load(false);
      })
      .catch((e) => {
        if (!ctrl.signal.aborted) {
          fail(e.message);
          load(false);
        }
      });
    return () => ctrl.abort();
  }, [id, language, page, retry]);
  const keywords = useMemo(() => cards.map(searchText), [cards]);
  const rows = useMemo(() => {
    const q = normalize(query);
    const matches = cards.filter((_, i) => keywords[i].includes(q));
    matches.sort((a, b) =>
      order === 'default'
        ? Number(!!b.image) - Number(!!a.image)
        : collator.compare(a[order] || '', b[order] || '') ||
          collator.compare(a.set, b.set) ||
          collator.compare(a.number, b.number),
    );
    return matches;
  }, [query, cards, order, keywords]);
  const index = selected ? rows.findIndex((c) => c.id === selected) : -1;
  const toolbar = useRef<HTMLDivElement>(null);
  const top = () => {
    const sheet = toolbar.current?.closest('.sheet-body');
    if (sheet) sheet.scrollTop = 0;
  };
  return (
    <div className="card-album">
      <div className="album-tools" ref={toolbar}>
        <div className="segments">
          {Object.entries(languages).map(([k, l]) => (
            <button
              key={k}
              aria-pressed={language === k}
              onClick={() => {
                top();
                changeLanguage(k as Language);
              }}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="split card-search">
          <input
            type="search"
            aria-label="筛选卡牌"
            placeholder="卡名、卡包或卡号"
            value={query}
            onChange={(e) => {
              top();
              search(e.target.value);
            }}
          />
          <select
            aria-label="卡牌排序"
            value={order}
            onChange={(e) => {
              top();
              sort(e.target.value as Order);
            }}
          >
            <option value="default">有图优先</option>
            <option value="set">按卡包</option>
            <option value="number">按卡号</option>
            <option value="rarity">按稀有度</option>
          </select>
          <span aria-live="polite">
            {busy && !cards.length ? '查询中' : rows.length + (more ? ' +' : '') + ' 张'}
          </span>
        </div>
      </div>
      {fallback && (
        <p className="album-fallback" role="status">
          已切换至备用卡库 {fallback}，收录可能不完整。
          <button className="link" disabled={busy} onClick={() => refresh(retry + 1)}>
            重试主卡库
          </button>
        </p>
      )}
      {rows.length > 0 && <CardGrid rows={rows} select={select} />}
      {index >= 0 && (
        <CardViewer
          id={id}
          language={language}
          rows={rows}
          index={index}
          select={select}
          close={() => select('')}
        />
      )}
      {!busy && !error && !rows.length && (
        <p className="notice">
          {cards.length ? '没有符合筛选条件的卡牌。' : '该卡库当前未返回可核验的记录。'}
        </p>
      )}
      {busy ? (
        cards.length ? (
          <p className="album-status" role="status">
            正在加载更多卡牌…
          </p>
        ) : (
          <div className="card-grid pending-grid" role="status" aria-label="正在查询卡库">
            {Array.from({ length: 12 }, (_, i) => (
              <span className="face-wrap" key={i} />
            ))}
          </div>
        )
      ) : error ? (
        <p role="alert">
          {error}{' '}
          <button className="link" onClick={() => refresh(retry + 1)}>
            重试
          </button>
        </p>
      ) : null}
      <small className="album-status">
        按物种收录各形态的实体卡，保留卡面原文。
        {(fallback === 'CardCorpus' || (!fallback && language !== 'CS')) && (
          <>
            {' '}
            索引整理自{' '}
            <a
              className="link"
              href="https://github.com/cardcorpus/pokemon-card-dataset"
              target="_blank"
              rel="noreferrer"
            >
              CardCorpus
            </a>
            （
            <a
              className="link"
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noreferrer"
            >
              CC BY 4.0
            </a>
            ），卡图及原文版权归原权利人所有。
          </>
        )}
      </small>
    </div>
  );
}
export default function PTCGCard({ pokemon }: { pokemon: Pokemon }) {
  const [language, set] = useState<Language>('CS');
  return <Cards key={language + pokemon.id} id={pokemon.id} language={language} changeLanguage={set} />;
}
