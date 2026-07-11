/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Flame, HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { Pokemon } from '../types/pokemon';
import { POKEMON_LIST } from '../data/pokemon';
import { getPokemonImageUrl } from '../utils/pokemonImage';

export const WhoIsThatPokemon: React.FC = () => {
  const [currentPokemon, setCurrentPokemon] = useState<Pokemon | null>(null);
  const [options, setOptions] = useState<Pokemon[]>([]);
  const [answered, setAnswered] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);

  // Initialize a round
  const startNewRound = () => {
    // 1. Choose a random Pokemon
    const randomIndex = Math.floor(Math.random() * POKEMON_LIST.length);
    const correctPoke = POKEMON_LIST[randomIndex];

    // 2. Choose 3 other random options
    const wrongOptions: Pokemon[] = [];
    while (wrongOptions.length < 3) {
      const idx = Math.floor(Math.random() * POKEMON_LIST.length);
      const randomPoke = POKEMON_LIST[idx];
      if (randomPoke.id !== correctPoke.id && !wrongOptions.some((p) => p.id === randomPoke.id)) {
        wrongOptions.push(randomPoke);
      }
    }

    // 3. Shuffle options
    const allOptions = [correctPoke, ...wrongOptions].sort(() => Math.random() - 0.5);

    setCurrentPokemon(correctPoke);
    setOptions(allOptions);
    setAnswered(false);
    setSelectedId(null);
  };

  useEffect(() => {
    startNewRound();
  }, []);

  const handleOptionClick = (id: number) => {
    if (answered || !currentPokemon) return;

    setSelectedId(id);
    setAnswered(true);

    const isCorrect = id === currentPokemon.id;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setStreak((prev) => {
        const next = prev + 1;
        if (next > bestStreak) setBestStreak(next);
        return next;
      });
    } else {
      setStreak(0);
    }
  };

  const handleReset = () => {
    setScore(0);
    setStreak(0);
    startNewRound();
  };

  if (!currentPokemon) return null;

  return (
    <div id="trivia-game-panel" className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm max-w-2xl mx-auto">
      {/* Game Header Stats */}
      <div className="flex justify-between items-center border-b border-gray-50 pb-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-1.5">
            <HelpCircle className="text-indigo-600" size={22} />
            我是谁？神奇宝贝猜猜看 (Who's that?)
          </h2>
          <p className="text-gray-400 text-xs mt-1">根据剪影，在下方四个选项中选出正确的神奇宝贝名字。</p>
        </div>

        {/* Reset */}
        <button
          onClick={handleReset}
          className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          title="重置积分"
        >
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Score and Streak Indicators */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-slate-50 border border-gray-100 p-3 rounded-2xl flex items-center gap-3">
          <div className="p-2 bg-amber-100 rounded-xl text-amber-600">
            <Trophy size={16} />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-semibold block">总得分</span>
            <span className="font-mono font-extrabold text-base text-gray-700">{score}</span>
          </div>
        </div>
        <div className="bg-slate-50 border border-gray-100 p-3 rounded-2xl flex items-center gap-3">
          <div className="p-2 bg-red-100 rounded-xl text-red-500">
            <Flame size={16} className={streak > 0 ? 'animate-bounce' : ''} />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-semibold block">当前连胜 / 最高</span>
            <span className="font-mono font-extrabold text-base text-gray-700">
              {streak} <span className="text-xs text-gray-300 font-normal">/ {bestStreak}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Silhouette Stage */}
      <div className="relative h-64 bg-gradient-to-br from-indigo-50 via-sky-50 to-blue-100 rounded-3xl overflow-hidden flex flex-col items-center justify-center p-6 border border-indigo-100/80 shadow-inner mb-6">
        {/* Background stage grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f46e50a_1px,transparent_1px),linear-gradient(to_bottom,#4f46e50a_1px,transparent_1px)] bg-[size:14px_24px] opacity-100" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/80 via-indigo-100/10 to-transparent opacity-100" />

        {/* Silhouette Image */}
        <div className="relative h-40 w-40 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.img
              key={`${currentPokemon.id}-${answered}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
              src={getPokemonImageUrl(currentPokemon.id, false, currentPokemon.isCustom)}
              alt="Mystery Pokemon"
              referrerPolicy="no-referrer"
              className={`h-full w-full object-contain filter select-none transition-all duration-500 ${
                answered ? 'brightness-100 drop-shadow-lg' : 'brightness-0 grayscale select-none pointer-events-none'
              }`}
            />
          </AnimatePresence>
        </div>

        {/* Reveal Overlay Feedback */}
        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 bg-white/95 border border-gray-100 px-4 py-1.5 rounded-full shadow-lg z-10 text-xs font-bold text-center"
          >
            {selectedId === currentPokemon.id ? (
              <span className="text-emerald-600">🎉 答对啦！这是 {currentPokemon.name}！</span>
            ) : (
              <span className="text-red-500">😢 答错咯，这其实是 {currentPokemon.name}。</span>
            )}
          </motion.div>
        )}
      </div>

      {/* Options Selection Button Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {options.map((option) => {
          const isCorrect = option.id === currentPokemon.id;
          const isSelected = option.id === selectedId;

          // Compute button styling based on answered state
          let btnStyle = 'bg-white hover:bg-slate-50 text-gray-700 border-gray-200';
          if (answered) {
            if (isCorrect) {
              btnStyle = 'bg-emerald-500 text-white border-emerald-400 font-bold shadow-md shadow-emerald-500/20';
            } else if (isSelected) {
              btnStyle = 'bg-rose-500 text-white border-rose-400 font-bold shadow-md shadow-rose-500/20';
            } else {
              btnStyle = 'bg-gray-50 text-gray-400 border-gray-100 opacity-60 pointer-events-none';
            }
          }

          return (
            <button
              key={option.id}
              onClick={() => handleOptionClick(option.id)}
              disabled={answered}
              className={`w-full text-center py-3.5 px-4 rounded-2xl border text-sm font-semibold transition-all shadow-xs duration-200 focus:outline-none cursor-pointer ${btnStyle}`}
            >
              {option.name}
            </button>
          );
        })}
      </div>

      {/* Action panel (Next round trigger) */}
      {answered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex justify-center"
        >
          <button
            onClick={startNewRound}
            className="flex items-center gap-1.5 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-semibold rounded-2xl border border-indigo-700 shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
          >
            进入下一题
            <ArrowRight size={15} />
          </button>
        </motion.div>
      )}
    </div>
  );
};
