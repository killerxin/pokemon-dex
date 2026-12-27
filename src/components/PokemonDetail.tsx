import { lazy, Suspense, useRef, useLayoutEffect, useState } from 'react';
import { X, ExternalLink, Plus, Check, Sparkles, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { entryNumber, regions, preview, type Entry, getTypeWeaknesses, TYPE_MAP } from '../data/pokemon';
import type { Pokemon } from '../types/pokemon';
import { stopCry } from '../utils/pokemonImage';
import {
  optionsFor,
  displayNames,
  type BattleForm,
  type DexForm,
  type Selection,
  type detailSequence,
} from '../data/dex';
import type { TeamMember } from '../utils/collections';
import { abilityDescriptions, profileOf } from '../data/profileLookup';
import type { Profile } from '../types/records';
import { Art, TypeChip, tint, Cry } from './PokemonCard';
const Evolution = lazy(() => import('./Evolution'));
const Moves = lazy(() => import('./MovesQuery'));
const Cards = lazy(() => import('./PTCGCard'));
const tabs = ['基础资料', '进化链', '技能查询', 'PTCG 卡牌'];

type Props = {
  p: Entry;
  initial?: DexForm;
  sequence: ReturnType<typeof detailSequence>;
  regionalNumber?: string;
  edition?: string;
  open: (p: Entry, variant?: DexForm) => void;
  close: () => void;
  team: TeamMember[];
  toggleTeam: (p: Pokemon, variant?: BattleForm) => void;
  browsingTeam: boolean;
  favorite: boolean;
  toggleFavorite: () => void;
  afterRemoval?: Selection | null;
  shiny: boolean;
  pixel: boolean;
};
export default function Detail({
  p,
  initial,
  sequence,
  regionalNumber,
  edition,
  open,
  close,
  team,
  toggleTeam,
  browsingTeam,
  favorite,
  toggleFavorite,
  afterRemoval,
  shiny,
  pixel,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const variants = optionsFor(p);
  const [tab, choose] = useState(0),
    [error, warn] = useState(''),
    [spark, toggle] = useState(shiny);
  useLayoutEffect(() => {
    const el = dialog.current!;
    // Let the dialog announce its name without selecting the first available arrow.
    el.autofocus = true;
    el.showModal();
    if (document.activeElement !== el) el.focus({ preventScroll: true });
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      el.close();
      document.body.style.overflow = old;
    };
  }, []);
  useLayoutEffect(() => {
    // Reaching an endpoint can disable the focused button and leave focus on the page.
    const el = dialog.current;
    if (el?.open && (!el.contains(document.activeElement) || document.activeElement?.matches(':disabled'))) {
      el.focus({ preventScroll: true });
    }
    // Keep both the header and the page behind the dialog stationary.
    body.current?.scrollTo(0, 0);
  }, [p.id, initial?.id, tab]);
  const index = variants.findIndex((f) => f.id === initial?.id);
  const variant = variants[index];
  const visit = (row: Selection, keepTab = false) => {
    stopCry();
    warn('');
    if (!keepTab || preview(row.p) || row.p.isCustom || row.variant?.kind === 'winds') choose(0);
    open(row.p, row.variant);
  };
  const select = (i: number) => visit({ p, variant: variants[i] });
  const neighbor = (row?: Selection) => row && displayNames(row.p, row.variant).full;
  const { previous, next, position, total } = sequence;
  const special = variant?.kind === 'winds' ? variant : undefined;
  const known = variant?.kind !== 'winds' && variant?.kind !== 'dmax' ? variant : undefined;
  const { title, full } = displayNames(p, variant);
  const [category, description, abilities]: Profile = (!preview(p) && !p.isCustom && profileOf(p.id)) || [
    preview(p) ? p.category : '原创宝可梦',
    p.description,
    [[p.ability, false]],
  ];
  const types = variant?.types ?? p.types;
  const kind = variant?.kind;
  const height = known?.height ?? p.height,
    weight = known?.weight ?? p.weight;
  const traits = known?.abilities ?? abilities;
  const stats = preview(p) || special ? null : (known?.stats ?? p.stats);
  const member = team.find((q) => q.id === p.id);
  const inTeam = !!member && member.formId === variant?.id;
  const fullTeam = !member && team.length >= 6;
  const matchups = Object.entries(getTypeWeaknesses(types))
    .filter(([, v]) => v !== 1)
    .sort((a, b) => b[1] - a[1]);
  const source = special
    ? special.source
    : preview(p)
      ? p.source
      : 'https://www.pokemon.cn/play/pokedex/' + String(p.id).padStart(4, '0');
  const otherTab = !special && !preview(p) && !p.isCustom;
  return (
    <dialog
      aria-label={full + '图鉴'}
      ref={dialog}
      onKeyDown={(e) => {
        if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
        const el = e.target as HTMLElement;
        if (el.closest('dialog') !== dialog.current || el.closest('input,textarea,select,[contenteditable]'))
          return;
        // Header controls sit outside the scroll region. Keep reading keys useful there.
        const content = body.current;
        if (content && !content.contains(el)) {
          const page = Math.round(content.clientHeight * 0.85);
          const offsets: Partial<Record<string, number>> = {
            ArrowDown: 40,
            ArrowUp: -40,
            PageDown: page,
            PageUp: -page,
            Home: -content.scrollTop,
            End: content.scrollHeight,
          };
          const offset = offsets[e.key];
          if (offset !== undefined) {
            e.preventDefault();
            content.scrollTop += offset;
            return;
          }
        }
        const row = e.key === 'ArrowLeft' ? previous : e.key === 'ArrowRight' ? next : undefined;
        if (row) {
          e.preventDefault();
          visit(row, true);
        }
      }}
      onCancel={(e) => {
        if (e.target !== dialog.current) return;
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      className={'sheet' + (otherTab ? ' sheet-tabbed' : '') + (tab === 3 ? ' card-sheet' : '')}
      style={tint(special ? 'Electric' : types[0])}
    >
      <div className="sheet-inner">
        <div className="detail-nav">
          {/* Explicit zero lets desktop WebKit reach these buttons with ordinary Tab. */}
          <nav aria-label="切换宝可梦">
            <button
              tabIndex={0}
              disabled={!previous}
              aria-label="上一只"
              title={neighbor(previous)}
              aria-keyshortcuts="ArrowLeft"
              onClick={() => previous && visit(previous, true)}
            >
              <ChevronLeft size={22} aria-hidden="true" /> 上一只
              {previous && <span>{neighbor(previous)}</span>}
            </button>
            <span className="detail-position" aria-live="polite" aria-atomic="true">
              <span className="sr-only">{full}，</span>
              {position} / {total}
            </span>
            <button
              tabIndex={0}
              disabled={!next}
              aria-label="下一只"
              title={neighbor(next)}
              aria-keyshortcuts="ArrowRight"
              onClick={() => next && visit(next, true)}
            >
              {next && <span>{neighbor(next)}</span>}
              下一只 <ChevronRight size={22} aria-hidden="true" />
            </button>
          </nav>
          <button
            tabIndex={0}
            className="icon detail-favorite"
            aria-pressed={favorite}
            aria-label={'收藏' + full}
            title={favorite ? '取消收藏' : '收藏当前形态'}
            onClick={() => {
              toggleFavorite();
              if (!favorite || afterRemoval === undefined) return;
              if (afterRemoval) visit(afterRemoval, true);
              else close();
            }}
          >
            <Heart size={19} fill={favorite ? 'currentColor' : 'none'} />
          </button>
          <button tabIndex={0} className="icon close" onClick={close} aria-label="关闭详情">
            <X size={20} />
          </button>
        </div>
        <div className="sheet-top">
          <div className="detail-art">
            <span className="watermark" />
            <Art p={p} form={variant} shiny={spark} pixel={pixel} priority />
          </div>
          <div className="sheet-title">
            <small>
              {regionalNumber ? (
                edition + ' ' + regionalNumber + ' · 全国 ' + entryNumber(p)
              ) : (
                <>
                  {entryNumber(p)}
                  {special
                    ? '　风与波'
                    : variant
                      ? '　' + regions[variant.generation]?.split(' · ')[0]
                      : otherTab && p.generation && '　' + regions[p.generation]?.split(' · ')[1]}
                </>
              )}
            </small>
            <h2>{title}</h2>
            <p>{special?.nameEn ?? p.nameEn}</p>
            <div className="chip-row">
              {special && <span className="special-tag">皮卡丘 · 特殊形态</span>}
              {types.map((t) => (
                <TypeChip key={t} type={t} />
              ))}
            </div>
          </div>
          {otherTab && !variant && (
            <div className="sheet-buttons">
              <Cry p={p} notify={warn} />
              <button
                className="icon"
                aria-pressed={spark}
                aria-label="切换闪光"
                onClick={() => toggle(!spark)}
              >
                <Sparkles size={18} />
              </button>
            </div>
          )}
        </div>
        {otherTab && (
          <div className="detail-tabs" role="group" aria-label="图鉴内容">
            {tabs.map((t, i) => (
              <button
                tabIndex={0}
                aria-pressed={tab === i}
                key={t}
                onClick={() => {
                  if (tab === i) body.current?.scrollTo(0, 0);
                  else choose(i);
                }}
              >
                {t}
              </button>
            ))}
          </div>
        )}
        <div
          className="sheet-body"
          ref={body}
          role="region"
          aria-label={otherTab ? tabs[tab] : '基础资料'}
          tabIndex={0}
        >
          {error && <p role="alert">{error}</p>}
          {tab !== 3 &&
            (variants.length > 4 ? (
              <label className="form-picker">
                切换形态
                <select aria-label="切换形态" value={index} onChange={(e) => select(+e.target.value)}>
                  <option value="-1">基础形态</option>
                  {variants.map(({ id, label: name }, i) => (
                    <option key={id} value={i}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              !!variants.length && (
                <div className="form-tabs">
                  {['基础形态', ...variants.map((f) => f.label)].map((l, i) => (
                    <button aria-pressed={index === i - 1} key={i} onClick={() => select(i - 1)}>
                      {l}
                    </button>
                  ))}
                </div>
              )
            ))}
          {special ? (
            <div className="special-profile">
              <p className="intro">{special.description}</p>
              <div className="sheet-end">
                <button className="link" onClick={() => select(-1)}>
                  查看皮卡丘基础形态
                </button>
                <a className="link" href={source} target="_blank" rel="noreferrer">
                  查看官网
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ) : tab === 0 ? (
            <>
              {kind === 'dmax' ? (
                <p className="mechanic-note">
                  <b>极巨化 · 《剑／盾》</b>在允许极巨化的对战中，每场可发动一次，通常持续 3
                  回合。外形沿用原有立绘，招式变为极巨招式。下方为原有种族值。
                </p>
              ) : (
                <div className="facts">
                  <span>
                    分类<b>{category}</b>
                  </span>
                  <span>
                    身高
                    <b>
                      {height} m{kind === 'gmax' && ' 以上'}
                    </b>
                  </span>
                  <span>
                    体重<b>{kind === 'gmax' ? '未知' : weight + ' kg'}</b>
                  </span>
                </div>
              )}
              {kind === 'gmax' && (
                <p className="mechanic-note">
                  拥有超极巨化因子的特定个体可以改变外形，使用专属的超极巨招式。
                </p>
              )}
              <p className="intro">
                {variant ? '基础形态图鉴记录 · ' : ''}
                {description}
              </p>
              <h3>特性</h3>
              {traits.length ? (
                traits.map(([ability, hidden]) => (
                  <div className="trait" key={ability}>
                    <b>
                      {ability}
                      {hidden && '（隐藏）'}
                    </b>
                    <span>{abilityDescriptions[ability]}</span>
                  </div>
                ))
              ) : (
                <p>暂无记录</p>
              )}
              {stats ? (
                <>
                  <h3>
                    种族值 <small>合计 {Object.values(stats).reduce((a, b) => a + b, 0)}</small>
                  </h3>
                  <div className="stats">
                    {(['hp', 'attack', 'defense', 'spAtk', 'spDef', 'speed'] as const).map((k, i) => (
                      <div key={k}>
                        <span>{['HP', '攻击', '防御', '特攻', '特防', '速度'][i]}</span>
                        <b>{stats[k]}</b>
                        <i>
                          <span style={{ width: Math.min(100, (stats[k] / 255) * 100) + '%' }} />
                        </i>
                      </div>
                    ))}
                  </div>
                  <h3>
                    属性相性 <small>仅按防守属性计算</small>
                  </h3>
                  <div className="weaknesses">
                    {matchups.map(([k, v]) => (
                      <span key={k}>
                        {TYPE_MAP[k]} ×{v}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <p className="notice">
                  《宝可梦 风与波》官网尚未列出全国图鉴编号、种族值和进化信息。暂不纳入数值对比和组队。
                </p>
              )}
              <div className="sheet-end">
                {!preview(p) && variant?.kind !== 'winds' && (
                  <button
                    className="primary"
                    disabled={fullTeam}
                    onClick={() => {
                      toggleTeam(p, variant);
                      if (inTeam && browsingTeam) {
                        const successor = next ?? previous;
                        if (successor) visit(successor, true);
                        else close();
                      }
                    }}
                  >
                    {inTeam ? <Check size={18} /> : <Plus size={18} />}
                    {inTeam
                      ? '移出队伍'
                      : fullTeam
                        ? '队伍已满'
                        : member
                          ? variant
                            ? '替换为当前形态'
                            : '替换为基础形态'
                          : '加入队伍'}
                  </button>
                )}
                {otherTab || preview(p) ? (
                  <a className="link" href={source} target="_blank" rel="noreferrer">
                    查看官网
                    <ExternalLink size={14} />
                  </a>
                ) : null}
              </div>
            </>
          ) : (
            !preview(p) && (
              <Suspense fallback={<p role="status">正在载入…</p>}>
                {tab === 1 && (
                  <Evolution
                    id={p.id}
                    selected={variant}
                    open={(target, form) => visit({ p: target, variant: form })}
                  />
                )}
                {tab === 2 && <Moves key={known?.id || p.id} id={known?.id || p.id} />}
                {tab === 3 && <Cards pokemon={p} />}
              </Suspense>
            )
          )}
        </div>
      </div>
    </dialog>
  );
}
