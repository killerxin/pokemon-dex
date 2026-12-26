import { useEffect, useState } from 'react';
import { AudioLines, RefreshCcw, ChevronRight } from 'lucide-react';
import { POKEMON_LIST } from '../data/pokemon';
import { Art } from './PokemonCard';
import { playCry, stopCry } from '../utils/pokemonImage';
import { useSaved } from '../utils/storage';

function round() {
  const pool = new Set<number>();
  while (pool.size < 4) pool.add(Math.floor(Math.random() * POKEMON_LIST.length));
  const options = Array.from(pool, (i) => POKEMON_LIST[i]);
  return { options, answer: options[Math.floor(Math.random() * 4)] };
}
export default function Quiz({ sound }: { sound: boolean }) {
  const [{ options, answer }, set] = useState(round);
  const [guess, choose] = useState(0),
    [score, points] = useState(0),
    [streak, run] = useState(0);
  const [best, record] = useSaved(sound ? 'cry_record' : 'shadow_record', 0);
  const [error, warn] = useState(false);
  useEffect(() => stopCry, []);
  function proceed() {
    stopCry();
    warn(false);
    set(round());
    choose(0);
  }
  function select(id: number) {
    if (guess) return;
    choose(id);
    if (id === answer.id) {
      points(score + 1);
      run(streak + 1);
      record(Math.max(best, streak + 1));
    } else run(0);
  }
  return (
    <section className="panel quiz">
      <div className="split">
        <span>
          答对 <b>{score}</b>　连对 <b>{streak}</b>　最佳 <b>{best}</b>
        </span>
        <button
          className="link"
          onClick={() => {
            points(0);
            run(0);
            proceed();
          }}
        >
          <RefreshCcw size={15} />
          重来
        </button>
      </div>
      <div className={'clue ' + (!guess ? 'hidden-art' : '')}>
        {sound && !guess ? (
          <button
            className="listen"
            onClick={() => {
              warn(false);
              playCry(answer.id).catch(() => warn(true));
            }}
          >
            <AudioLines size={50} />
            播放叫声
          </button>
        ) : (
          <Art p={answer} hiddenName={!guess} priority />
        )}
      </div>
      <h2 aria-live="polite">
        {guess
          ? (answer.id === guess ? '答对了！是' : '答案是') + answer.name
          : error
            ? '暂时无法播放，请重试或换一题'
            : sound
              ? '这是哪只宝可梦的叫声？'
              : '这是谁的剪影？'}
      </h2>
      <div className="answers">
        {options.map((p) => (
          <button
            key={p.id}
            disabled={!!guess}
            className={guess ? (answer.id === p.id ? 'correct' : guess === p.id ? 'incorrect' : '') : ''}
            onClick={() => select(p.id)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <button className="primary" onClick={proceed}>
        {guess ? '下一题' : '换一题'}
        <ChevronRight size={18} />
      </button>
    </section>
  );
}
