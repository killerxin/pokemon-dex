import { lazy, Suspense, useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  BookOpen,
  ArrowLeftRight,
  Swords,
  ScanFace,
  AudioLines,
  MapPin,
  FlaskConical,
  Heart,
  Moon,
  Sun,
  Grid2x2,
  List,
  ChevronDown,
  Layers,
  SlidersHorizontal,
  Search,
  X,
  Sparkles,
  Blocks,
  ArrowDownUp,
  Shapes,
  Menu,
  RotateCcw,
  ArrowUp,
} from 'lucide-react';
import { memberView, restoreCustom, restoreTeam, updateTeam, type TeamMember } from './utils/collections';
import { TYPE_MAP, regions, type Entry } from './data/pokemon';
import {
  modes,
  editions,
  filterDex,
  detailSequence,
  dexNumber,
  rowKey,
  type BattleForm,
  type Selection,
  type DexForm,
} from './data/dex';
import type { Pokemon } from './types/pokemon';
import { PokemonCard, TypeChip } from './components/PokemonCard';
import { useSaved } from './utils/storage';
import { stopCry } from './utils/pokemonImage';
import { APP_VERSION } from './data/version';

const Compare = lazy(() => import('./components/StatCompare'));
const Team = lazy(() => import('./components/TeamBuilder').then((m) => ({ default: m.TeamBuilder })));
const Quiz = lazy(() => import('./components/WhoIsThatPokemon'));
const Lab = lazy(() => import('./components/OakLab').then((m) => ({ default: m.OakLab })));
const MapView = lazy(() =>
  import('./components/PokemonCenterMap').then((m) => ({ default: m.PokemonCenterMap })),
);
const Detail = lazy(() => import('./components/PokemonDetail'));
const nav = [
  ['dex', '图鉴探索', BookOpen],
  ['compare', '双星对比', ArrowLeftRight],
  ['team', '战术阵容', Swords],
  ['quiz', '剪影猜猜', ScanFace],
  ['cry', '叫声猜猜', AudioLines],
  ['map', '圣地打卡', MapPin],
  ['lab', '大木实验室', FlaskConical],
] as const;
type Tab = (typeof nav)[number][0];
const getTab = () => nav.find(([k]) => k === location.hash.slice(1))?.[0] || 'dex';
const special = {
  all: '全部形态',
  mega: '超级进化',
  dmax: '极巨化',
  gmax: '超极巨化',
  regional: '地区形态',
  winds: '风与波',
  other: '其他形态',
  any: '所有特殊形态',
};
const sorts = ['编号升序', '编号降序', '名称排序', '种族值最高', '速度最快', '攻击最高'];
const loading = (
  <div role="status" className="notice">
    正在载入…
  </div>
);

function Banner({
  query,
  setQuery,
  mode,
  change,
}: {
  query: string;
  setQuery: (v: string) => void;
  mode: number;
  change: (v: number) => void;
}) {
  const edition = editions.find(([id]) => id === mode);
  const shortcut = modes.find(([id]) => id === mode);
  const title = edition ? edition[1] + '图鉴' : shortcut?.[1];
  return (
    <section className="banner">
      <div className="hero-ball" aria-hidden="true" />
      <div className="banner-content">
        <div className="dex-heading">
          <div className="eyebrow">{edition ? edition[2] : shortcut?.[2]}</div>
          <h1>
            <label className="mode-picker">
              {title}
              <ChevronDown aria-hidden="true" />
              <select aria-label="切换图鉴" value={mode} onChange={(e) => change(Number(e.target.value))}>
                <optgroup label="图鉴模式">
                  {modes.map(([id, name]) => (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="地区与版本">
                  {editions.map(([id, name, version]) => (
                    <option key={id} value={id}>
                      {name}图鉴 · {version}
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>
          </h1>
        </div>
        <label className="searchbar">
          <Search size={21} />
          <input
            type="search"
            aria-label="搜索宝可梦"
            placeholder="搜索宝可梦名称、英文名或编号"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query ? (
            <button aria-label="清空搜索" onClick={() => setQuery('')}>
              <X size={18} />
            </button>
          ) : (
            <kbd>/</kbd>
          )}
        </label>
      </div>
    </section>
  );
}
export default function App() {
  const [tab, setTab] = useState<Tab>(getTab);
  const [selected, setSelection] = useState<Selection | null>(null);
  const open = useCallback(
    (p: Entry | null, variant?: DexForm) => setSelection(p ? { p, variant } : null),
    [],
  );
  const [dex, setDex] = useState(1);
  const [query, setQuery] = useState('');
  const [dark, setDark] = useSaved('dark_mode', false);
  const [shiny, setShiny] = useSaved('shiny_mode', false);
  const [pixel, setPixel] = useSaved('sprite_mode', false);
  const [list, setList] = useSaved('list_view', false);
  const [favorites, setFavorites] = useSaved<Entry['id'][]>('favorites', []);
  const [custom, setCustom] = useSaved<Pokemon[]>('custom_pokemons', [], restoreCustom);
  const [team, setTeam] = useSaved<TeamMember[]>('team', [], restoreTeam);
  const [gen, setGen] = useState(0),
    [sort, setSort] = useState(0);
  const [form, setForm] = useState<keyof typeof special>('all'),
    [types, setTypes] = useState<string[]>([]);
  const [liked, setLiked] = useState(false);
  const [panel, setPanel] = useState(''),
    [count, setCount] = useState(36);
  const [toast, notify] = useState('');
  const anchor = useRef<HTMLDivElement>(null);
  const tabLabel = nav.find(([k]) => k === tab)![1];
  const toggle = useCallback(
    (id: Entry['id']) => setFavorites((f) => (f.includes(id) ? f.filter((k) => k !== id) : [...f, id])),
    [setFavorites],
  );
  const mode = dex !== 1 ? dex : gen === 10 ? -10 : form !== 'all' ? -1 : liked ? -2 : 1;
  const reset = () => {
    setDex(1);
    setQuery('');
    setTypes([]);
    setGen(0);
    setForm('all');
    setLiked(false);
    setSort(0);
    setPanel('');
  };
  const changeMode = (id: number) => {
    reset();
    if (id > 1) setDex(id);
    if (id === -10) setGen(10);
    if (id === -1) setForm('any');
    if (id === -2) setLiked(true);
  };
  const active = !!(dex !== 1 || gen || types.length || form !== 'all' || liked || query || sort);
  const switchPanel = (name: string) => setPanel((p) => (p === name ? '' : name));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => notify(''), 3200);
      return () => clearTimeout(t);
    }
  }, [toast]);
  useEffect(() => {
    const hash = () => {
      setTab(getTab());
      open(null);
      setPanel('');
      window.scrollTo(0, 0);
      stopCry();
    };
    const click = (e: Event) => {
      if (!e.composedPath().some((node) => node instanceof Element && node.hasAttribute('data-menu')))
        setPanel('');
    };
    const keys = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanel('');
      if (
        e.key === '/' &&
        !document.querySelector('dialog[open]') &&
        !(e.target as Element).matches('input,textarea,select')
      ) {
        const search = document.querySelector<HTMLInputElement>('.searchbar input, .compare-input input');
        if (search) {
          e.preventDefault();
          search.focus();
        }
      }
    };
    const full = () => notify('设备存储空间不足，本次更改仅在当前页面有效');
    addEventListener('hashchange', hash);
    addEventListener('storagefull', full);
    document.addEventListener('click', click);
    document.addEventListener('keydown', keys);
    return () => {
      removeEventListener('hashchange', hash);
      removeEventListener('storagefull', full);
      document.removeEventListener('click', click);
      document.removeEventListener('keydown', keys);
    };
  }, []);
  const results = useMemo(
    () => filterDex({ query, gen, dex, types, form, sort, liked, favorites, custom }),
    [query, gen, dex, types, form, sort, liked, favorites, custom],
  );
  const sequence = useMemo(() => {
    if (!selected) return;
    const national = () =>
      filterDex({
        query: '',
        gen: 0,
        dex: 1,
        types: [],
        form: 'all',
        sort: 0,
        liked: false,
        favorites: [],
        custom,
      });
    // A single exact search is a starting point. Keep the mode and all other filters.
    const rows =
      tab === 'team'
        ? team.map(memberView)
        : tab !== 'dex'
          ? national()
          : query.trim() && results.length === 1
            ? filterDex({ query: '', gen, dex, types, form, sort, liked, favorites, custom })
            : results;
    return detailSequence(selected, rows, national);
  }, [selected, tab, results, query, gen, dex, types, form, sort, liked, favorites, custom, team]);
  const selectedKey = selected && rowKey(selected.p, selected.variant);
  // Removing a favorite should stay within the filtered list. A detail page
  // reached through an evolution or form link may not be part of that list.
  const favoriteIndex =
    tab === 'dex' && liked && selected ? results.findIndex((item) => item.key === selectedKey) : -1;
  useEffect(() => setCount(36), [query, gen, dex, types, form, sort, liked, list]);
  useEffect(() => {
    if (!anchor.current || tab !== 'dex' || count >= results.length || !('IntersectionObserver' in window))
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setCount((n) => n + 36);
      },
      { rootMargin: '320px' },
    );
    observer.observe(anchor.current);
    return () => observer.disconnect();
  }, [count, results.length, tab]);
  const toggleTeam = (p: Pokemon, variant?: BattleForm) =>
    setTeam((current) => updateTeam(current, p, variant));
  const navLinks = nav.map(([k, label, Icon]) => (
    <a
      key={k}
      href={'#' + k}
      onClick={() => {
        setPanel('');
        if (k === tab) window.scrollTo(0, 0);
      }}
      aria-current={k === tab ? 'page' : undefined}
    >
      <Icon size={17} />
      {label}
      {k === 'team' && team.length > 0 && <small>{team.length}</small>}
    </a>
  ));
  return (
    <>
      <header className="mast">
        <div className="wrap mast-inner">
          <a className="brand" href="#dex" onClick={reset}>
            <img alt="" src="/ball.svg" width="38" height="38" />
            添の宝可梦图鉴
          </a>
          <nav className="desktop-nav">{navLinks}</nav>
          <div className="actions">
            <button
              className="icon"
              title="闪光形态"
              aria-label="闪光形态"
              aria-pressed={shiny}
              onClick={() => setShiny(!shiny)}
            >
              <Sparkles />
            </button>
            <button
              className="icon"
              title="像素模式"
              aria-label="像素模式"
              aria-pressed={pixel}
              onClick={() => setPixel(!pixel)}
            >
              <Blocks />
            </button>
            <button
              className="icon"
              title="深色模式"
              aria-label="深色模式"
              aria-pressed={dark}
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              className="icon mobile-only"
              aria-label="模块菜单"
              aria-expanded={panel === 'nav'}
              data-menu
              onClick={() => switchPanel('nav')}
            >
              {panel === 'nav' ? <X /> : <Menu />}
            </button>
          </div>
          {panel === 'nav' && (
            <nav className="mobile-nav pop" data-menu>
              {navLinks}
            </nav>
          )}
        </div>
      </header>
      <main className="wrap">
        {tab === 'dex' ? (
          <>
            <Banner query={query} setQuery={setQuery} mode={mode} change={changeMode} />
            <section className="toolbar" aria-label="筛选和排序">
              <div className="filters">
                <label className="field" data-active={!!gen}>
                  <Layers />
                  {regions[gen].split(' · ')[0]}
                  <ChevronDown />
                  <select
                    aria-label="选择世代"
                    value={gen}
                    onChange={(e) => {
                      const next = +e.target.value;
                      if (next === 10) {
                        setDex(1);
                        setForm('all');
                      }
                      if (next !== 10 && form === 'winds') setForm('all');
                      setGen(next);
                    }}
                  >
                    {regions.map((r, i) => (
                      <option key={i} value={i}>
                        {r}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="filter-anchor" data-menu>
                  <button
                    className="field"
                    data-active={!!types.length}
                    aria-expanded={panel === 'types'}
                    onClick={() => switchPanel('types')}
                  >
                    <SlidersHorizontal />
                    {types.length ? types.map((t) => TYPE_MAP[t]).join(' / ') : '属性筛选'}
                    <ChevronDown />
                  </button>
                  {panel === 'types' && (
                    <div className="pop type-grid">
                      <strong>属性组合</strong>
                      <button className="link" onClick={() => setTypes([])}>
                        清除
                      </button>
                      {Object.keys(TYPE_MAP).map((t) => (
                        <button
                          key={t}
                          aria-pressed={types.includes(t)}
                          disabled={types.length === 2 && !types.includes(t)}
                          onClick={() =>
                            setTypes((a) => (a.includes(t) ? a.filter((s) => s !== t) : [...a, t]))
                          }
                        >
                          <TypeChip type={t} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <label className="field" data-active={form !== 'all'}>
                  <Shapes />
                  {form === 'all' || form === 'any' ? '特殊形态' : special[form]}
                  <ChevronDown />
                  <select
                    aria-label="选择特殊形态"
                    value={form}
                    onChange={(e) => {
                      const next = e.target.value as keyof typeof special;
                      if (next === 'winds') {
                        setDex(1);
                        setGen(10);
                      }
                      if (gen === 10 && !['any', 'all', 'winds'].includes(next)) setGen(0);
                      setForm(next);
                    }}
                  >
                    {Object.entries(special).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  aria-label="只看收藏"
                  aria-pressed={liked}
                  className="field likes"
                  onClick={() => setLiked(!liked)}
                >
                  <Heart fill={liked ? 'currentColor' : 'none'} />
                  <span>我的收藏</span>
                </button>
              </div>
              <div className="view-tools">
                <span role="status">
                  共 <b>{results.length.toLocaleString('en-US')}</b> 条
                </span>
                {active && (
                  <button className="link" onClick={reset}>
                    <RotateCcw size={14} />
                    重置
                  </button>
                )}
                <label className="field sort">
                  <ArrowDownUp />
                  {sorts[sort]}
                  <ChevronDown />
                  <select aria-label="排序" value={sort} onChange={(e) => setSort(+e.target.value)}>
                    {sorts.map((s, i) => (
                      <option key={s} value={i}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="switch">
                  <button aria-label="网格视图" aria-pressed={!list} onClick={() => setList(false)}>
                    <Grid2x2 />
                  </button>
                  <button aria-label="列表视图" aria-pressed={list} onClick={() => setList(true)}>
                    <List />
                  </button>
                </div>
              </div>
            </section>
            {form === 'dmax' && (
              <p className="notice">
                《剑／盾》极巨化 · 以原有外形展示。具有超极巨化因子的个体可在「超极巨化」中查看。
              </p>
            )}
            {gen === 10 && (
              <p className="notice">
                《宝可梦 风与波》最初的搭档与特殊的皮卡丘
                {(pixel || shiny) && ' · 仅展示官方立绘'}
              </p>
            )}
            <div className={list ? 'dex-grid as-list' : 'dex-grid'} data-winds={gen === 10}>
              {results.slice(0, count).map(({ p, variant, key }, i) => (
                <PokemonCard
                  key={key}
                  variant={variant}
                  number={dexNumber(dex, p.id)}
                  p={p}
                  open={open}
                  pixel={pixel}
                  shiny={shiny}
                  favorite={favorites.includes(key)}
                  toggle={toggle}
                  notify={notify}
                  priority={i < 6}
                />
              ))}
            </div>
            {results.length === 0 && (
              <div className="notice empty">
                <h2>{liked && !favorites.length ? '还没有收藏' : '没有找到匹配的宝可梦'}</h2>
                <p>
                  {liked && !favorites.length
                    ? '点击卡片右上角的爱心，即可添加到收藏。'
                    : '试试其他名称、编号或属性组合。'}
                </p>
                <button className="primary" onClick={reset}>
                  查看全部
                </button>
              </div>
            )}
            {count < results.length && (
              <div className="more" ref={anchor}>
                <button className="field" onClick={() => setCount((n) => n + 36)}>
                  加载更多
                </button>
              </div>
            )}
            {count > 36 && (
              <button className="back-up icon" onClick={() => window.scrollTo(0, 0)} aria-label="回到顶部">
                <ArrowUp />
              </button>
            )}
          </>
        ) : (
          <section className="module">
            <div className="module-head">
              <h1>{tabLabel}</h1>
              <a href="#dex">
                <BookOpen size={18} />
                返回图鉴
              </a>
            </div>
            <Suspense fallback={loading}>
              {tab === 'compare' && <Compare open={open} shiny={shiny} pixel={pixel} />}
              {tab === 'team' && (
                <Team
                  team={team}
                  isShinyMode={shiny}
                  pixel={pixel}
                  open={open}
                  onRemoveFromTeam={(id) => setTeam((t) => t.filter((p) => p.id !== id))}
                  onClearTeam={() => setTeam([])}
                />
              )}
              {(tab === 'quiz' || tab === 'cry') && <Quiz key={tab} sound={tab === 'cry'} />}
              {tab === 'map' && <MapView team={team} custom={custom} isShinyMode={shiny} />}
              {tab === 'lab' && (
                <Lab
                  customPokemons={custom}
                  onAddCustomPokemon={(p) => setCustom([p, ...custom.filter((x) => x.id !== p.id)])}
                />
              )}
            </Suspense>
          </section>
        )}
      </main>
      <footer className="wrap site-end">
        <span>添の宝可梦图鉴 · v{APP_VERSION}</span>
        <span>非官方爱好者图鉴 · 素材版权归原权利人所有</span>
      </footer>
      {selected && sequence && selectedKey !== null && (
        <Suspense fallback={<div className="toast">正在打开图鉴…</div>}>
          <Detail
            sequence={sequence}
            p={selected.p}
            initial={selected.variant}
            regionalNumber={tab === 'dex' ? dexNumber(dex, selected.p.id) : undefined}
            edition={editions.find(([id]) => id === dex)?.[1]}
            team={team}
            toggleTeam={toggleTeam}
            browsingTeam={tab === 'team'}
            favorite={favorites.includes(selectedKey)}
            toggleFavorite={() => toggle(selectedKey)}
            afterRemoval={
              favoriteIndex >= 0
                ? (results[favoriteIndex + 1] ?? results[favoriteIndex - 1] ?? null)
                : undefined
            }
            open={open}
            close={() => {
              open(null);
              stopCry();
            }}
            shiny={shiny}
            pixel={pixel}
          />
        </Suspense>
      )}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
