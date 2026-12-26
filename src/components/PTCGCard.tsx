import { useEffect, useState, useLayoutEffect, useMemo, useRef } from 'react';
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
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show(true);
          observer.disconnect();
        }
      },
      { root: box.current.closest('.sheet'), rootMargin: '120px 0px' },
    );
    observer.observe(box.current);
    return () => observer.disconnect();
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
    const sheet = el.closest('.sheet')!;
    const offset = sheet.scrollTop;
    el.showModal();
    return () => {
      el.close();
      sheet.scrollTop = offset;
    };
  }, []);
  useLayoutEffect(() => {
    dialog.current?.scrollTo(0, 0);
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
          step(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div className="viewer-body">
        <div className="viewer-tools">
          <button className="link" onClick={close}>
            <Grid2x2 size={17} />
            返回卡册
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
      '/api/ptcg-detail?v=2&' + new URLSearchParams({ id: String(id), region: language, key: card.id }),
      ctrl.signal,
    )
      .then((d) => {
        if (d.id !== card.id || d.name !== card.name) throw Error('卡面与详情不一致，已停止显示。');
        if (!ctrl.signal.aborted) set(d);
      })
      .catch((e) => {
        if (!ctrl.signal.aborted) fail(e.message);
      });
    return () => ctrl.abort();
  }, [id, language, card, retry]);
  if (error)
    return (
      <p role="alert">
        {error}{' '}
        <button className="link" onClick={() => refresh(retry + 1)}>
          重试
        </button>
      </p>
    );
  if (!data)
    return (
      <div className="printing">
        <div className="face">
          <Face card={card} priority />
        </div>
        <section>
          <b>{card.name}</b>
          <p>
            {card.set} · {card.number}
          </p>
          <p role="status">正在核对卡号…</p>
        </section>
      </div>
    );
  return (
    <div className="printing">
      <div className="face">
        {data.image ? (
          <a href={data.image} target="_blank" rel="noreferrer" aria-label="放大卡图">
            <Face card={data} priority />
          </a>
        ) : (
          <Face card={data} />
        )}
      </div>
      <section>
        <div className="split">
          <h3>{data.name}</h3>
          {data.hp != null && <b>HP {data.hp}</b>}
        </div>
        <p>
          {data.setName} {data.set} · {data.number} {data.rarity}
        </p>
        <p>{[data.element, data.stage, data.released].filter(Boolean).join(' · ')}</p>
        <p className="card-text">{data.description || '卡库未提供文字详情，请查阅卡面。'}</p>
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
          {language === 'CS' ? 'Cryst 卡牌数据库' : language === 'TC' ? 'CardCorpus' : 'TCGdex'}
          <ExternalLink size={14} />
        </a>
      </section>
    </div>
  );
}
type Order = 'default' | 'set' | 'number' | 'rarity';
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
      '/api/ptcg-search?v=2&' + new URLSearchParams({ id: String(id), region: language, page: String(page) }),
      ctrl.signal,
    )
      .then((d) => {
        if (ctrl.signal.aborted) return;
        update((prev) => [...new Map([...prev, ...d.list].map((c) => [c.id, c])).values()]);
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
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = cards.filter((c) =>
      [c.name, c.alias, c.set, c.setName, c.number, c.rarity, c.set + '-' + c.number, c.set + ':' + c.number]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
    matches.sort((a, b) =>
      order === 'default'
        ? Number(!!b.image) - Number(!!a.image)
        : String(a[order] || '').localeCompare(String(b[order] || ''), 'zh-Hans', { numeric: true }) ||
          String(a.number).localeCompare(String(b.number), undefined, { numeric: true }),
    );
    return matches;
  }, [query, cards, order]);
  const index = selected ? rows.findIndex((c) => c.id === selected) : -1;
  const toolbar = useRef<HTMLDivElement>(null);
  const top = () => {
    const sheet = toolbar.current?.closest('.sheet');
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
            {(language === 'CS' || language === 'TC') && <option value="rarity">按稀有度</option>}
          </select>
          <span aria-live="polite">
            {busy && !cards.length ? '查询中' : rows.length + (more ? ' +' : '') + ' 张'}
          </span>
        </div>
      </div>
      {rows.length > 0 && (
        <div className="card-grid">
          {rows.map((card, i) => (
            <button
              className="card-cover"
              key={card.id}
              aria-label={'查看卡牌 ' + card.name + ' ' + card.set + ' ' + card.number}
              onClick={() => select(card.id)}
              aria-haspopup="dialog"
            >
              <Face card={card} small priority={i < 3} />
              <span className="card-name">{card.name}</span>
              <span className="card-index">
                {card.set} · {card.number}
              </span>
              {card.rarity && card.rarity !== '无标记' && <span className="rarity">{card.rarity}</span>}
            </button>
          ))}
        </div>
      )}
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
        {language === 'TC' && (
          <>
            {' '}
            繁中索引整理自{' '}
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
