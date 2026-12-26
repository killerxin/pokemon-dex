import { useEffect, useState } from 'react';
import rawMoves from '../data/skills.json';
import type { Learnsets, MoveCatalog } from '../types/records';
import { TYPE_MAP } from '../data/pokemon';

const reference: MoveCatalog = rawMoves;
const methods = ['全部', '升级', '遗传', '传授', '招式机'];
export default function MovesQuery({ id }: { id: number }) {
  const [sets, setSets] = useState<Learnsets | null>(null);
  const [game, choose] = useState(''),
    [method, filter] = useState(0),
    [word, search] = useState('');
  const [failed, fail] = useState(false),
    [retry, refresh] = useState(0);
  useEffect(() => {
    const ctrl = new AbortController();
    fail(false);
    fetch('/data/moves-' + Math.floor(id / 25) + '.json', { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw Error('招式数据加载失败');
        return r.json() as Promise<Record<number, Learnsets>>;
      })
      .then((data) => {
        if (ctrl.signal.aborted) return;
        const catalog = data[id] ?? {};
        if (!Object.values(catalog).every(Array.isArray)) throw Error('招式数据不完整');
        choose(Object.keys(catalog).at(-1) || '');
        setSets(catalog);
      })
      .catch(() => {
        if (!ctrl.signal.aborted) fail(true);
      });
    return () => ctrl.abort();
  }, [id, retry]);
  if (failed)
    return (
      <button className="field" onClick={() => refresh(retry + 1)}>
        加载失败，重试
      </button>
    );
  if (!sets) return <p role="status">载入招式中…</p>;
  if (!game) return <p>未收录该形态的独立招式记录。可切回基础形态查询。</p>;
  const rows = sets[game].filter(
    ([move, m]) => (!method || method === m) && reference.skills[move]?.[0]?.includes(word.trim()),
  );
  return (
    <>
      <div className="move-tools">
        <select aria-label="游戏版本" value={game} onChange={(e) => choose(e.target.value)}>
          {Object.keys(sets)
            .reverse()
            .map((g) => (
              <option key={g} value={g}>
                {reference.games[g]}
              </option>
            ))}
        </select>
        <select aria-label="习得方式" value={method} onChange={(e) => filter(+e.target.value)}>
          {methods.map((m, i) => (
            <option value={i} key={m}>
              {m}
            </option>
          ))}
        </select>
        <input
          type="search"
          placeholder="搜索招式"
          aria-label="搜索招式"
          value={word}
          onChange={(e) => search(e.target.value)}
        />
      </div>
      <small>习得方式取自所选版本，招式参数取自 PokeAPI 当前资料。</small>
      <table className="moves">
        <thead>
          <tr>
            {['习得', '名称', '属性', '威力', '命中', 'PP'].map((x) => (
              <th key={x}>{x}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([move, m, l]) => {
            const [name, type, power, accuracy, pp] = reference.skills[move];
            return (
              <tr key={[move, m, l].join('-')}>
                <td>{m === 1 ? (l ? 'Lv.' + l : '进化时') : methods[m]}</td>
                <td>{name}</td>
                <td>{TYPE_MAP[type]}</td>
                <td>{power || '—'}</td>
                <td>{accuracy ? accuracy + '%' : '—'}</td>
                <td>{pp || '—'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {!rows.length && <p className="notice">此版本没有匹配的招式。</p>}
    </>
  );
}
