import { memo, useState, useRef, useEffect } from 'react';
import {
  type LucideIcon,
  Leaf,
  Flame,
  Droplet,
  Zap,
  Snowflake,
  HandFist,
  Skull,
  Mountain,
  Wind,
  Eye,
  Bug,
  Gem,
  Ghost,
  Orbit,
  Hexagon,
  Sparkles,
  Moon,
  CircleDot,
  Heart,
  Volume2,
} from 'lucide-react';
import { type Entry, preview, entryNumber, TYPE_MAP } from '../data/pokemon';
import { displayNames, rowKey, type DexForm } from '../data/dex';
import { getPokemonImageUrl, playCry } from '../utils/pokemonImage';
import { PokemonFusionImage } from './PokemonFusionImage';

const icons: Record<string, LucideIcon> = {
  Grass: Leaf,
  Fire: Flame,
  Water: Droplet,
  Electric: Zap,
  Normal: CircleDot,
  Ice: Snowflake,
  Fighting: HandFist,
  Poison: Skull,
  Ground: Mountain,
  Flying: Wind,
  Psychic: Eye,
  Bug,
  Rock: Gem,
  Ghost,
  Dragon: Orbit,
  Steel: Hexagon,
  Fairy: Sparkles,
  Dark: Moon,
};
export const colors: Record<string, string> = {
  Grass: '#32985c',
  Fire: '#ec6036',
  Water: '#337bda',
  Electric: '#e49b00',
  Normal: '#787c89',
  Ice: '#188d9d',
  Fighting: '#c14d32',
  Poison: '#9852c6',
  Ground: '#aa672c',
  Flying: '#607fd1',
  Psychic: '#d74882',
  Bug: '#829721',
  Rock: '#9b7f43',
  Ghost: '#7464ad',
  Dragon: '#5456c5',
  Steel: '#547991',
  Fairy: '#db5894',
  Dark: '#5b5365',
};
export const tint = (type: string) => ({ '--tone': colors[type] || colors.Normal }) as React.CSSProperties;
export function TypeChip({ type }: { type: string }) {
  const Icon = icons[type] || CircleDot;
  return (
    <span className="type-chip" style={tint(type)}>
      <Icon size={14} strokeWidth={2.5} />
      {TYPE_MAP[type] || type}
    </span>
  );
}
export function Art({
  p,
  shiny = false,
  pixel = false,
  priority = false,
  form,
  hiddenName = false,
}: {
  p: Entry;
  shiny?: boolean;
  pixel?: boolean;
  priority?: boolean;
  form?: DexForm;
  hiddenName?: boolean;
}) {
  const [failed, fail] = useState('');
  const holder = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(priority || !('IntersectionObserver' in window));
  useEffect(() => {
    if (near || priority || !holder.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(holder.current);
    return () => observer.disconnect();
  }, [near, priority]);
  if (!near && !priority) return <span className="art-space" ref={holder} />;
  if (!preview(p) && p.isFusion && p.fusionParents && !p.imageUrl)
    return <PokemonFusionImage {...p.fusionParents} isShiny={shiny} />;
  const src =
    form && form.kind !== 'dmax'
      ? form.kind === 'winds'
        ? '/forms/' + form.id + '.png'
        : getPokemonImageUrl(form.id)
      : preview(p)
        ? '/art/' + p.id + '.webp'
        : p.imageUrl || getPokemonImageUrl(p.id, shiny, p.isCustom, pixel);
  return failed === src ? (
    <span className="placeholder">暂无图片</span>
  ) : (
    <img
      src={src}
      width="272"
      height="272"
      className={
        'poke-art' +
        (pixel && (!form || form.kind === 'dmax') && !preview(p) ? ' pixels' : '') +
        (form?.kind === 'dmax' ? ' dmax-art' : '')
      }
      alt={hiddenName ? '宝可梦剪影' : displayNames(p, form).full}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => fail(src)}
    />
  );
}
export function Cry({ p, notify }: { p: Entry; notify: (s: string) => void }) {
  if (preview(p) || p.isCustom) return null;
  return (
    <button
      className="icon cry"
      aria-label={'播放' + p.name + '的叫声'}
      title="播放叫声"
      onClick={() => playCry(p.id).catch((e) => notify(e.message))}
    >
      <Volume2 size={18} />
    </button>
  );
}
interface Props {
  p: Entry;
  variant?: DexForm;
  number?: string;
  favorite: boolean;
  toggle: (id: Entry['id']) => void;
  open: (p: Entry, variant?: DexForm) => void;
  notify: (s: string) => void;
  shiny: boolean;
  pixel: boolean;
  priority: boolean;
}
export const PokemonCard = memo(function PokemonCard({
  p,
  variant,
  number,
  favorite,
  toggle,
  open,
  notify,
  ...mode
}: Props) {
  const { title, subtitle, full } = displayNames(p, variant);
  const types = variant?.types ?? p.types;
  const key = rowKey(p, variant);
  const special = variant?.kind === 'winds';
  return (
    <article
      className="poke-tile"
      data-form={variant?.kind}
      style={tint(special ? 'Electric' : types[0])}
      id={'pokemon-card-' + (variant ? 'form-' + variant.id : p.id)}
    >
      <div className="tile-art">
        <span className="watermark" />
        <Art p={p} form={variant} {...mode} />
      </div>
      <span className="tile-num">{number ?? entryNumber(p)}</span>
      <button
        className="icon favorite"
        aria-label={'收藏' + full}
        aria-pressed={favorite}
        onClick={() => toggle(key)}
      >
        <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
      </button>
      <div className="tile-caption">
        <div className="tile-title">
          <h2>
            <button onClick={() => open(p, variant)} aria-label={'查看' + full}>
              {title}
            </button>
          </h2>
          <span lang={subtitle === p.nameEn || special ? 'en' : 'zh-CN'}>{subtitle}</span>
        </div>
        <div className="chip-row">
          {special && <span className="special-tag">皮卡丘 · 特殊形态</span>}
          {types.map((t) => (
            <TypeChip key={t} type={t} />
          ))}
        </div>
      </div>
      {!variant && <Cry p={p} notify={notify} />}
    </article>
  );
});
