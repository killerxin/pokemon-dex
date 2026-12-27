import { ArrowRight, GitBranch } from 'lucide-react';
import { species, type Entry, numberOf } from '../data/pokemon';
import type { Pokemon } from '../types/pokemon';
import { displayNames, formsOf, dynamaxOf, type DexForm, rowKey } from '../data/dex';
import { familyOf } from '../data/evolutionPaths';
import { Art, tint } from './PokemonCard';

type Node = { p: Pokemon; form?: DexForm };
type Props = { id: number; selected?: DexForm; open: (p: Entry, variant?: DexForm) => void };
export default function Evolution({ id, selected, open }: Props) {
  const { paths, members } = familyOf(id);
  const base = species.get(id)!;
  const regional = paths.filter((edge) => edge.region);
  const usual = paths.filter((edge) => !edge.region);
  const battles: Node[] = [],
    others: Node[] = [],
    local: Node[] = [];
  const dynamic = dynamaxOf(base);
  for (const p of members) {
    for (const form of formsOf(p)) {
      if (form.kind === 'gmax' || form.kind === 'mega') battles.push({ p, form });
      else if (form.kind === 'regional') {
        if (!regional.some((e) => e.from.form?.id === form.id || e.to.form?.id === form.id))
          local.push({ p, form });
      } else if (!paths.some((e) => e.from.form?.id === form.id || e.to.form?.id === form.id))
        others.push({ p, form });
    }
  }
  if (dynamic) battles.push({ p: base, form: dynamic });
  if (!paths.length && !local.length && !battles.length && !others.length) {
    return (
      <div className="family family-empty">
        <GitBranch aria-hidden="true" size={44} />
        <p>{base.name}没有已收录的进化路线。</p>
        <button className="link" onClick={() => open(base, selected)}>
          返回基础资料 <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    );
  }
  const hasGmax = battles.some(({ form }) => form?.kind === 'gmax');
  const link = ({ p, form }: Node, compact = false) => {
    const { title, full } = displayNames(p, form);
    const active = id === p.id && selected?.id === form?.id;
    return (
      <button
        key={rowKey(p, form)}
        className="evo-node"
        aria-current={active ? 'true' : undefined}
        style={tint(form?.types[0] || p.types[0])}
        aria-label={'查看' + full + '资料'}
        onClick={() => open(p, form)}
      >
        <Art p={p} form={form} priority />
        <b>{title}</b>
        {form && form.label !== title ? (
          <small>{form.label}</small>
        ) : compact && form?.kind === 'mega' ? (
          <small>超级进化</small>
        ) : (
          <small>{numberOf(p)}</small>
        )}
      </button>
    );
  };
  const chain = (edges: typeof paths) =>
    edges.map(({ from, to, conditions, region }) => (
      <div key={rowKey(from.p, from.form) + '-' + rowKey(to.p, to.form)} className="evo">
        {link(from)}
        <div>
          {region && <strong>{region}</strong>}
          <ArrowRight size={19} />
          {conditions.map((condition, i) => (
            <span key={condition}>
              {i > 0 ? '或 ' : ''}
              {region ? condition.replace(region + ' · ', '') : condition}
            </span>
          ))}
        </div>
        {link(to)}
      </div>
    ));
  const gallery = (items: Node[]) => (
    <div className="evo-gallery">{items.map((item) => link(item, true))}</div>
  );
  return (
    <div className="family">
      {!!usual.length && (
        <section>
          <h3>进化路线</h3>
          {chain(usual)}
        </section>
      )}
      {!!(regional.length || local.length) && (
        <section>
          <h3>{regional.length ? '地区进化分支' : '地区形态'}</h3>
          {chain(regional)}
          {!!local.length && gallery(local)}
        </section>
      )}
      {!!battles.length && (
        <section>
          <h3>战斗中的形态变化</h3>
          {gallery(battles)}
          <small>
            战斗结束后恢复。{dynamic && '极巨化沿用原有外形。'}
            {hasGmax && '超极巨化需要对应的超极巨化因子。'}
          </small>
        </section>
      )}
      {!!others.length && (
        <section>
          <h3>其他形态</h3>
          {gallery(others)}
        </section>
      )}
      {!paths.length && <p className="notice">该宝可梦没有已收录的进化路线。</p>}
      {!!paths.length && <small>点击头像查看对应形态。进化条件会随游戏版本变化。</small>}
    </div>
  );
}
