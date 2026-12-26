import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { POKEMON_LIST, numberOf, total } from '../data/pokemon';
import { Art, TypeChip, tint } from './PokemonCard';
import type { Pokemon } from '../types/pokemon';
const labels = { hp: 'HP', attack: '攻击', defense: '防御', spAtk: '特攻', spDef: '特防', speed: '速度' };
export default function Compare({
  open,
  shiny,
  pixel,
}: {
  open: (p: Pokemon) => void;
  shiny: boolean;
  pixel: boolean;
}) {
  const [[a, b], set] = useState([POKEMON_LIST[5], POKEMON_LIST[8]]);
  return (
    <div className="panel comparison">
      <div className="compare-pair">
        {[a, b].map((p, i) => (
          <div key={i} style={tint(p.types[0])}>
            <select
              aria-label={i ? '右侧宝可梦' : '左侧宝可梦'}
              value={p.id}
              onChange={(e) => {
                const next = POKEMON_LIST[+e.target.value - 1];
                set(i ? [a, next] : [next, b]);
              }}
            >
              {POKEMON_LIST.map((item) => (
                <option key={item.id} value={item.id}>
                  {numberOf(item)} {item.name}
                </option>
              ))}
            </select>
            <button onClick={() => open(p)}>
              <Art p={p} shiny={shiny} pixel={pixel} priority />
              <strong>{p.name}</strong>
            </button>
            <div className="chip-row">
              {p.types.map((t) => (
                <TypeChip key={t} type={t} />
              ))}
            </div>
          </div>
        ))}
        <button className="icon" aria-label="交换位置" onClick={() => set([b, a])}>
          <ArrowLeftRight />
        </button>
      </div>
      {Object.entries({ ...labels, total: '合计' }).map(([key, label]) => {
        const [x, y] = [a, b].map((p) => (key === 'total' ? total(p) : (p.stats[key as keyof typeof labels])));
        const max = Math.max(x, y, 1);
        return (
          <div className="bar-pair" key={key}>
            <b>{x}</b>
            <i>
              <span style={{ width: (x / max) * 100 + '%' }} />
            </i>
            <strong>{label}</strong>
            <i>
              <span style={{ width: (y / max) * 100 + '%' }} />
            </i>
            <b>{y}</b>
          </div>
        );
      })}
    </div>
  );
}
