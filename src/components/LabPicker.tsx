import { useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { normalizeName } from '../data/dex';
import { POKEMON_LIST, numberOf } from '../data/pokemon';
import type { Pokemon } from '../types/pokemon';
import { Art, TypeChip } from './PokemonCard';

export default function LabPicker({
  slot,
  custom,
  choose,
  close,
}: {
  slot: 'A' | 'B';
  custom: Pokemon[];
  choose: (p: Pokemon) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [search, setSearch] = useState('');
  const [count, show] = useState(30);
  const key = normalizeName(search).replace(/^#/, '');
  const results = [...custom, ...POKEMON_LIST].filter(
    (p) =>
      !key ||
      normalizeName(p.name).includes(key) ||
      normalizeName(p.nameEn).includes(key) ||
      (/^\d+$/.test(key) && p.id === Number(key)),
  );
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    el.querySelector('input')?.focus();
    return () => {
      el.close();
      document.body.style.overflow = old;
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="lab-picker"
      aria-label={'选择宝可梦 ' + slot}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div>
        <header>
          <div className="split">
            <h3>选择宝可梦 {slot}</h3>
            <button className="icon" aria-label="关闭选择" onClick={close}>
              <X size={18} />
            </button>
          </div>
          <input
            aria-label="检索宝可梦"
            type="search"
            placeholder="搜索宝可梦名称、英文名或编号"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              show(30);
              dialog.current?.scrollTo(0, 0);
            }}
          />
        </header>
        {results.slice(0, count).map((p) => (
          <button className="lab-candidate" key={p.id} onClick={() => choose(p)} aria-label={'选择' + p.name}>
            <span>
              <Art p={p} />
            </span>
            <span>
              {p.name}
              <small>
                {numberOf(p)} · {p.nameEn}
              </small>
            </span>
            <span className="chip-row">
              {p.types.map((t) => (
                <TypeChip key={t} type={t} />
              ))}
            </span>
          </button>
        ))}
        {count < results.length && (
          <button className="link" onClick={() => show((n) => n + 30)}>
            加载更多
          </button>
        )}
        {!results.length && <p role="status">没有匹配的宝可梦。</p>}
      </div>
    </dialog>
  );
}
