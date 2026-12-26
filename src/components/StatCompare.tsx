import { memo, useMemo, useRef, useState } from 'react';
import { ArrowLeftRight, Search } from 'lucide-react';
import { POKEMON_LIST, numberOf, preview, species } from '../data/pokemon';
import { displayNames, filterDex, normalizeName, optionsFor, type DexForm } from '../data/dex';
import { Art, TypeChip, tint } from './PokemonCard';
import type { Pokemon, PokemonStats } from '../types/pokemon';

type Side = 0 | 1;
type Choice = { p: Pokemon; variant?: Exclude<DexForm, { kind: 'winds' }> };
type Pair = [Choice, Choice];
const sideNames = ['左侧', '右侧'] as const;
const labels = {
  hp: 'HP',
  attack: '攻击',
  defense: '防御',
  spAtk: '特攻',
  spDef: '特防',
  speed: '速度',
  total: '合计',
};
const identifiers = Object.keys(labels) as (keyof typeof labels)[];
const fullName = ({ p, variant }: Choice) => displayNames(p, variant).full;
const values = ({ p, variant }: Choice): PokemonStats & { total: number } => {
  const stats = variant?.stats ?? p.stats;
  return { ...stats, total: Object.values(stats).reduce((sum, v) => sum + v, 0) };
};

// Keep the complete native selector available without recreating 2,050 options with every keystroke.
const Options = memo(function Options() {
  return (
    <>
      {POKEMON_LIST.map((item) => (
        <option key={item.id} value={item.id}>
          {numberOf(item)} {item.name}
        </option>
      ))}
    </>
  );
});

function Lookup({ assign }: { assign: (side: Side, choice: Choice) => void }) {
  const [query, setQuery] = useState('');
  const { results, unknown } = useMemo(() => {
    const term = normalizeName(query).replace(/^#/, '');
    if (!term) return { results: [], unknown: false };
    const rows = filterDex({
      query,
      gen: 0,
      dex: 1,
      types: [],
      form: 'all',
      liked: false,
      favorites: [],
      sort: 0,
      custom: [],
    });
    const options = rows.flatMap(({ p, variant, key }) =>
      preview(p) || variant?.kind === 'winds' ? [] : [{ p, variant, key }],
    );
    const exact = (item: Choice) =>
      Number(
        normalizeName(fullName(item)) === term || (!item.variant && normalizeName(item.p.nameEn) === term),
      );
    options.sort((a, b) => exact(b) - exact(a));
    return { results: options, unknown: rows.length > options.length };
  }, [query]);
  return (
    <div className="compare-lookup">
      <label className="compare-input">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          aria-label="搜索对比宝可梦"
          placeholder="搜索名称、英文名、编号或形态"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && !e.nativeEvent.isComposing) {
              setQuery('');
              e.preventDefault();
            }
          }}
        />
      </label>
      {query.trim() && (
        <div className="compare-results">
          <small role="status">
            {results.length
              ? results.length > 6
                ? '找到 ' + results.length + ' 项，显示前 6 项'
                : '找到 ' + results.length + ' 项'
              : unknown
                ? '该条目的种族值尚未公布，暂时无法对比。'
                : '没有匹配的宝可梦，请更换关键词。'}
          </small>
          {results.slice(0, 6).map((item) => (
            <div className="compare-hit" key={item.key}>
              <Art p={item.p} form={item.variant} priority />
              <span>
                {fullName(item)}
                <small>
                  {numberOf(item.p)} · {item.p.nameEn}
                </small>
              </span>
              {sideNames.map((label, i) => (
                <button
                  key={label}
                  aria-label={fullName(item) + '放到' + label}
                  onClick={() => {
                    setQuery('');
                    assign(i as Side, item);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Compare({
  open,
  shiny,
  pixel,
}: {
  open: (p: Pokemon, form?: DexForm) => void;
  shiny: boolean;
  pixel: boolean;
}) {
  const [[a, b], set] = useState<Pair>([{ p: POKEMON_LIST[5] }, { p: POKEMON_LIST[8] }]);
  const art = useRef<(HTMLButtonElement | null)[]>([]);
  const replace = (index: number, item: Choice) =>
    set(([left, right]) => (index ? [left, item] : [item, right]));
  const [left, right] = [values(a), values(b)];
  // All six attributes share a scale. Only the total has its own denominator.
  const scale = Math.max(...identifiers.filter((k) => k !== 'total').flatMap((k) => [left[k], right[k]]), 1);
  return (
    <div className="panel comparison">
      <Lookup
        assign={(side, item) => {
          replace(side, item);
          requestAnimationFrame(() => art.current[side]?.focus({ preventScroll: true }));
        }}
      />
      <div className="compare-pair">
        {[a, b].map(({ p, variant }, i) => {
          const types = variant?.types ?? p.types;
          const forms = optionsFor(p).filter((f) => f.kind !== 'winds');
          const label = sideNames[i],
            name = displayNames(p, variant).full;
          return (
            <div key={label} style={tint(types[0])}>
              <select
                aria-label={label + '宝可梦'}
                value={p.id}
                onChange={(e) => {
                  const next = species.get(Number(e.target.value));
                  if (next) replace(i, { p: next });
                }}
              >
                <Options />
              </select>
              <button
                className="compare-art"
                ref={(el) => {
                  art.current[i] = el;
                }}
                aria-label={'查看' + label + name + '的详情'}
                title={name}
                onClick={() => open(p, variant)}
              >
                <Art p={p} form={variant} shiny={shiny} pixel={pixel} priority />
                <strong>{p.name}</strong>
              </button>
              <div className="chip-row">
                {types.map((t) => (
                  <TypeChip key={t} type={t} />
                ))}
              </div>
              <select
                aria-label={label + '形态'}
                disabled={!forms.length}
                title={variant?.label || '基础形态'}
                value={variant?.id ?? ''}
                onChange={(e) =>
                  replace(i, { p, variant: forms.find((f) => String(f.id) === e.target.value) })
                }
              >
                <option value="">基础形态</option>
                {forms.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
        <button className="icon" aria-label="交换位置" onClick={() => set([b, a])}>
          <ArrowLeftRight size={19} />
        </button>
      </div>
      <div aria-live="polite" className="sr-only">
        左侧{fullName(a)}，合计 {left.total}。右侧{fullName(b)}，合计 {right.total}。
      </div>
      {identifiers.map((key) => {
        const x = left[key],
          y = right[key],
          max = key === 'total' ? Math.max(x, y, 1) : scale;
        return (
          <div
            className={'bar-pair' + (key === 'total' ? ' bar-total' : '')}
            key={key}
            title={x === y ? '相同' : (x > y ? '左侧' : '右侧') + '高 ' + Math.abs(x - y)}
          >
            <b className={x > y ? 'higher' : ''}>{x}</b>
            <i>
              <span style={{ width: (x / max) * 100 + '%' }} />
            </i>
            <strong>{labels[key]}</strong>
            <i>
              <span style={{ width: (y / max) * 100 + '%' }} />
            </i>
            <b className={y > x ? 'higher' : ''}>{y}</b>
          </div>
        );
      })}
      {[a, b].some((item) => item.variant?.kind === 'dmax' || item.variant?.kind === 'gmax') && (
        <p className="compare-note">极巨化与超极巨化显示原有种族值，未计入对战时的 HP 加成。</p>
      )}
    </div>
  );
}
