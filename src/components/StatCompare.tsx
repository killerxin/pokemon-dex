/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowRightLeft, TrendingUp, Sparkles } from 'lucide-react';
import { Pokemon } from '../types/pokemon';
import { POKEMON_LIST, TYPE_MAP, TYPE_STYLES } from '../data/pokemon';
import { getPokemonImageUrl } from '../utils/pokemonImage';

interface StatCompareProps {
  onSelectPokemon: (pokemon: Pokemon) => void;
  isShinyMode?: boolean;
}

export const StatCompare: React.FC<StatCompareProps> = ({ onSelectPokemon, isShinyMode = false }) => {
  const [pokeAId, setPokeAId] = useState<number>(6);  // Default: Charizard
  const [pokeBId, setPokeBId] = useState<number>(9);  // Default: Blastoise

  const pokeA = POKEMON_LIST.find((p) => p.id === pokeAId) || POKEMON_LIST[0];
  const pokeB = POKEMON_LIST.find((p) => p.id === pokeBId) || POKEMON_LIST[1];

  const compareStats = [
    { name: '生命 HP', valA: pokeA.stats.hp, valB: pokeB.stats.hp, max: 180 },
    { name: '攻击 ATK', valA: pokeA.stats.attack, valB: pokeB.stats.attack, max: 150 },
    { name: '防御 DEF', valA: pokeA.stats.defense, valB: pokeB.stats.defense, max: 180 },
    { name: '特攻 SATK', valA: pokeA.stats.spAtk, valB: pokeB.stats.spAtk, max: 160 },
    { name: '特防 SDEF', valA: pokeA.stats.spDef, valB: pokeB.stats.spDef, max: 140 },
    { name: '速度 SPE', valA: pokeA.stats.speed, valB: pokeB.stats.speed, max: 150 },
  ];

  const totalA = (Object.values(pokeA.stats) as number[]).reduce((sum, curr) => sum + curr, 0);
  const totalB = (Object.values(pokeB.stats) as number[]).reduce((sum, curr) => sum + curr, 0);

  // Quick preset matchups
  const presets = [
    { label: '喷火龙 vs 水箭龟 (宿命对决)', idA: 6, idB: 9 },
    { label: '妙蛙花 vs 喷火龙 (草火争霸)', idA: 3, idB: 6 },
    { label: '超梦 vs 梦幻 (起源对决)', idA: 150, idB: 151 },
    { label: '皮卡丘 vs 伊布 (吉祥物之战)', idA: 25, idB: 133 },
    { label: '雷伊布 vs 顽皮雷弹 (极速战役)', idA: 135, idB: 101 },
  ];

  const handleSelectPreset = (idA: number, idB: number) => {
    setPokeAId(idA);
    setPokeBId(idB);
  };

  return (
    <div id="compare-panel" className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
      <div className="border-b border-gray-50 pb-4 mb-6">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <ArrowRightLeft className="text-indigo-600 animate-pulse" size={22} />
          双星对比实验室 (Stat Duel)
        </h2>
        <p className="text-gray-400 text-xs mt-1">任选两只神奇宝贝，分析其雷达属性差异及实战优劣强弱。</p>
      </div>

      {/* Selector Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Selector A */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-400">选择宝可梦 A</label>
          <select
            value={pokeAId}
            onChange={(e) => setPokeAId(Number(e.target.value))}
            className="w-full text-sm border border-gray-200 rounded-2xl px-4 py-3 bg-white hover:border-indigo-200 transition-colors focus:ring-2 focus:ring-indigo-100 focus:outline-none cursor-pointer"
          >
            {POKEMON_LIST.map((p) => (
              <option key={p.id} value={p.id}>
                #{String(p.id).padStart(3, '0')} {p.name} ({p.nameEn})
              </option>
            ))}
          </select>
        </div>

        {/* Selector B */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-400">选择宝可梦 B</label>
          <select
            value={pokeBId}
            onChange={(e) => setPokeBId(Number(e.target.value))}
            className="w-full text-sm border border-gray-200 rounded-2xl px-4 py-3 bg-white hover:border-indigo-200 transition-colors focus:ring-2 focus:ring-indigo-100 focus:outline-none cursor-pointer"
          >
            {POKEMON_LIST.map((p) => (
              <option key={p.id} value={p.id}>
                #{String(p.id).padStart(3, '0')} {p.name} ({p.nameEn})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Preset Matchups */}
      <div className="flex flex-wrap gap-1.5 mb-8">
        {presets.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => handleSelectPreset(preset.idA, preset.idB)}
            className="text-xs bg-indigo-50/50 hover:bg-indigo-100 text-indigo-700 font-medium px-3.5 py-1.5 rounded-full border border-indigo-100/60 transition-colors cursor-pointer"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Card: Pokemon A */}
        <div className="lg:col-span-3 flex flex-col items-center bg-gray-50/50 rounded-3xl border border-gray-100/70 p-6 text-center relative group">
          <div className="absolute top-4 left-4 font-mono font-bold text-gray-300">A</div>
          <img
            src={getPokemonImageUrl(pokeA.id, isShinyMode, pokeA.isCustom)}
            alt={pokeA.name}
            referrerPolicy="no-referrer"
            loading="eager"
            fetchPriority="high"
            className="h-28 w-28 md:h-36 md:w-36 object-contain filter drop-shadow-md cursor-pointer transition-transform duration-200 group-hover:scale-110"
            onClick={() => onSelectPokemon(pokeA)}
          />
          <h3 className="text-lg font-bold text-gray-800 mt-4">{pokeA.name}</h3>
          <p className="font-mono text-[11px] text-gray-400 font-medium mb-3">{pokeA.nameEn}</p>
          <div className="flex gap-1.5">
            {pokeA.types.map(t => (
              <span key={t} className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${TYPE_STYLES[t]?.bg} ${TYPE_STYLES[t]?.text} ${TYPE_STYLES[t]?.border}`}>
                {TYPE_MAP[t]}
              </span>
            ))}
          </div>
        </div>

        {/* Middle Stats bars */}
        <div className="lg:col-span-6 space-y-4">
          {compareStats.map((stat, index) => {
            const diff = stat.valA - stat.valB;
            const diffText = diff > 0 ? `A +${diff}` : diff < 0 ? `B +${Math.abs(diff)}` : '平手';
            const winnerColor = diff > 0 ? 'text-indigo-600' : diff < 0 ? 'text-rose-600' : 'text-gray-400';

            return (
              <div key={index} className="space-y-1.5">
                {/* Header */}
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono font-bold text-indigo-700">{stat.valA}</span>
                  <span className="text-gray-500 font-semibold">{stat.name}</span>
                  <span className="font-mono font-bold text-rose-700">{stat.valB}</span>
                </div>

                {/* Bars comparison */}
                <div className="flex items-center gap-2">
                  {/* Bar A (HP, etc. going leftwards) */}
                  <div className="flex-1 h-3 bg-gray-100 rounded-full flex justify-end overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(stat.valA / stat.max) * 100}%` }}
                      transition={{ duration: 0.5 }}
                      className={`h-full bg-indigo-500 rounded-l-full`}
                    />
                  </div>

                  {/* Delta indicator */}
                  <span className={`w-14 text-center font-bold text-[10px] ${winnerColor} font-mono bg-gray-50 px-1 py-0.5 rounded border border-gray-100`}>
                    {diffText}
                  </span>

                  {/* Bar B (HP, etc. going rightwards) */}
                  <div className="flex-1 h-3 bg-gray-100 rounded-full flex justify-start overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(stat.valB / stat.max) * 100}%` }}
                      transition={{ duration: 0.5 }}
                      className={`h-full bg-rose-500 rounded-r-full`}
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {/* Grand Total Comparison */}
          <div className="border-t border-gray-100 pt-4 mt-6 flex justify-between items-center bg-indigo-50/30 p-3.5 rounded-2xl border border-indigo-100/50">
            <div className="flex items-center gap-2">
              <TrendingUp className="text-indigo-500" size={16} />
              <span className="text-xs font-semibold text-gray-500">种族值总和对决</span>
            </div>
            <div className="flex items-center font-mono font-extrabold text-sm gap-4">
              <span className="text-indigo-600">{totalA}</span>
              <ChevronRight size={14} className="text-gray-400" />
              <span className={totalA > totalB ? 'text-indigo-600' : totalB > totalA ? 'text-rose-600' : 'text-gray-400'}>
                {totalA > totalB 
                  ? `A 领先 ${totalA - totalB}` 
                  : totalB > totalA 
                    ? `B 领先 ${totalB - totalA}` 
                    : '完美均势'
                }
              </span>
              <ChevronRight size={14} className="text-gray-400" />
              <span className="text-rose-600">{totalB}</span>
            </div>
          </div>
        </div>

        {/* Right Card: Pokemon B */}
        <div className="lg:col-span-3 flex flex-col items-center bg-gray-50/50 rounded-3xl border border-gray-100/70 p-6 text-center relative group">
          <div className="absolute top-4 right-4 font-mono font-bold text-gray-300">B</div>
          <img
            src={getPokemonImageUrl(pokeB.id, isShinyMode, pokeB.isCustom)}
            alt={pokeB.name}
            referrerPolicy="no-referrer"
            loading="eager"
            fetchPriority="high"
            className="h-28 w-28 md:h-36 md:w-36 object-contain filter drop-shadow-md cursor-pointer transition-transform duration-200 group-hover:scale-110"
            onClick={() => onSelectPokemon(pokeB)}
          />
          <h3 className="text-lg font-bold text-gray-800 mt-4">{pokeB.name}</h3>
          <p className="font-mono text-[11px] text-gray-400 font-medium mb-3">{pokeB.nameEn}</p>
          <div className="flex gap-1.5">
            {pokeB.types.map(t => (
              <span key={t} className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${TYPE_STYLES[t]?.bg} ${TYPE_STYLES[t]?.text} ${TYPE_STYLES[t]?.border}`}>
                {TYPE_MAP[t]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
