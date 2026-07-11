/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, BookOpen, Zap, Info, ChevronRight, RefreshCw, AlertCircle } from 'lucide-react';
import { Pokemon } from '../types/pokemon';
import { POKEMON_LIST, TYPE_MAP, TYPE_STYLES } from '../data/pokemon';
import { MOVE_ZH } from '../data/moveZh';
import { generateMovesForPokemon, PokemonMove, MOVES_BY_TYPE } from '../utils/movesGenerator';

// Build a fast lookup: normalized English move name -> full PokemonMove (Chinese name + details)
const MOVE_BY_EN: Record<string, PokemonMove> = {};
for (const type of Object.keys(MOVES_BY_TYPE)) {
  for (const cat of ['levelUp', 'tutor', 'tmHm'] as const) {
    for (const m of MOVES_BY_TYPE[type][cat]) {
      MOVE_BY_EN[m.nameEn.toLowerCase().replace(/\s+/g, '-')] = m as PokemonMove;
    }
  }
}
import { getPokemonImageUrl } from '../utils/pokemonImage';

interface MovesQueryProps {
  customPokemons?: Pokemon[];
  onSelectPokemon?: (poke: Pokemon) => void;
  pokemon?: Pokemon;
}

export function MovesQuery({ customPokemons = [], onSelectPokemon, pokemon }: MovesQueryProps) {
  const combinedPokemons = (() => {
    const list: Pokemon[] = [];
    const seen = new Set<number>();
    for (const p of [...customPokemons, ...POKEMON_LIST]) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        list.push(p);
      }
    }
    return list;
  })();

  // Search & Suggestion States
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<Pokemon[]>([]);
  
  // Selected Pokemon
  const [selectedPoke, setSelectedPoke] = useState<Pokemon>(() => pokemon || combinedPokemons[0]);

  // Sync with pokemon prop if provided
  useEffect(() => {
    if (pokemon) {
      setSelectedPoke(pokemon);
    }
  }, [pokemon]);

  // Moves Data State
  const [movesSource, setMovesSource] = useState<'local' | 'ai' | 'real'>('real');
  const [movesData, setMovesData] = useState<{
    levelUp: PokemonMove[];
    tutor: PokemonMove[];
    tmHm: PokemonMove[];
  }>(() => generateMovesForPokemon(pokemon || combinedPokemons[0]));

  // Loading & Error States
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Sub Tab for different move learning categories
  const [activeSubTab, setActiveSubTab] = useState<'levelUp' | 'tutor' | 'tmHm'>('levelUp');

  const containerRef = useRef<HTMLDivElement>(null);

  // Handle outside clicks to close suggestions
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sync moves when selected Pokémon changes — use REAL PokeAPI data (non-simulated)
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setApiError(null);
    setMovesSource('real');

    // Tracks moves not found in the curated dictionary, so we fetch their real
    // attributes (type/power/...) from PokeAPI below — independent of whether we
    // already resolved a Chinese name via MOVE_ZH.
    const needAttr = new Set<string>();
    const buildMove = (m: { nameEn: string; level?: number }, withLevel = false): PokemonMove => {
      const key = (m.nameEn || '').toLowerCase().replace(/\s+/g, '-');
      const dict: PokemonMove | undefined = MOVE_BY_EN[key];
      if (dict) {
        return { ...dict, level: withLevel ? m.level : dict.level };
      }
      needAttr.add(m.nameEn);
      return {
        name: MOVE_ZH[key] || m.nameEn,
        nameEn: m.nameEn,
        type: 'Normal',
        category: 'Status',
        power: '-',
        accuracy: '-',
        pp: 0,
        level: withLevel ? m.level : undefined,
        description: '',
      };
    };

    fetch(`/api/pokemon-moves/${selectedPoke.id}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('fetch failed'))))
      .then(async (data: any) => {
        if (!isMounted) return;
        let levelUp = (data.levelUp || []).map((m: any) => buildMove(m, true));
        // Sort level-up moves by learn level ascending (missing level treated as 0).
        levelUp.sort((a: any, b: any) => (a.level ?? 0) - (b.level ?? 0));
        let tutor = (data.tutor || []).map((m: any) => buildMove(m));
        let tmHm = (data.machine || []).map((m: any) => buildMove(m));

        // For moves not found in our Chinese dictionary, fetch their real attributes from PokeAPI
        const missing = [...levelUp, ...tutor, ...tmHm]
          .filter((x) => needAttr.has(x.nameEn))
          .map((x) => x.nameEn);
        const uniq = Array.from(new Set(missing)).slice(0, 50);
        if (uniq.length) {
          const details = await Promise.all(
            uniq.map((n) =>
              fetch(`https://pokeapi.co/api/v2/move/${n}`)
                .then((r) => (r.ok ? r.json() : null))
                .catch(() => null)
            )
          );
          details.forEach((d: any, i: number) => {
            if (!d) return;
            const n = uniq[i];
            const baseType = (d.type?.name || 'normal').charAt(0).toUpperCase() + (d.type?.name || 'normal').slice(1);
            const cat = d.damage_class?.name;
            const category = cat === 'physical' ? 'Physical' : cat === 'special' ? 'Special' : 'Status';
            const apply = (arr: PokemonMove[]) =>
              arr.forEach((x) => {
                if (x.nameEn === n) {
                  x.type = baseType;
                  x.category = category;
                  x.power = d.power ?? '-';
                  x.accuracy = d.accuracy ?? '-';
                  x.pp = d.pp ?? 0;
                  x.name = MOVE_ZH[n] || (d.name ? d.name.charAt(0).toUpperCase() + d.name.slice(1) : n);
                }
              });
            apply(levelUp);
            apply(tutor);
            apply(tmHm);
          });
        }

        setMovesData({ levelUp, tutor, tmHm });
        setIsLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        console.warn('Real moves fetch failed, fallback to local generator:', err);
        setMovesData(generateMovesForPokemon(selectedPoke));
        setMovesSource('local');
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedPoke]);

  // Update suggestions on search query change
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const query = searchQuery.toLowerCase().trim();
    const filtered = combinedPokemons.filter(
      (p) =>
        p.name.includes(query) ||
        p.nameEn.toLowerCase().includes(query) ||
        String(p.id) === query
    ).slice(0, 8); // Limit suggestions to 8 items

    setSuggestions(filtered);
  }, [searchQuery]);

  // Trigger Professor Oak AI Deep Query
  const handleAIDeepQuery = async () => {
    setIsLoading(true);
    setApiError(null);
    try {
      const response = await fetch('/api/pokemon-moves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: selectedPoke.name,
          id: selectedPoke.id,
          types: selectedPoke.types,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '大木博士的研究所服务器有点拥挤，请稍后再试！');
      }

      const result = await response.json();
      if (result && result.levelUp) {
        setMovesData(result);
        setMovesSource('ai');
      } else {
        throw new Error('返回的招式数据结构不完整。');
      }
    } catch (err: any) {
      console.error(err);
      setApiError(err.message || '大木博士的 AI 配招服务暂不可用，当前展示的是 PokeAPI 官方真实招式数据。');
      // Keep the already-loaded real (PokeAPI) data; do NOT fall back to simulated moves
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPoke = (poke: Pokemon) => {
    setSelectedPoke(poke);
    setSearchQuery('');
    setShowSuggestions(false);
    if (onSelectPokemon) {
      onSelectPokemon(poke);
    }
  };

  const isCustom = selectedPoke.id < 0;
  const formattedId = isCustom ? 'Fakemon' : `#${String(selectedPoke.id).padStart(3, '0')}`;
  const primaryType = selectedPoke.types[0] || 'Normal';
  const typeStyle = TYPE_STYLES[primaryType] || TYPE_STYLES.Normal;

  const imageUrl = getPokemonImageUrl(selectedPoke.id, false, isCustom);

  // Filter moves to render
  const currentMoves = movesData[activeSubTab] || [];

  return (
    <div className="space-y-6" id="moves-query-container">
      {/* Search Header Panel */}
      {!pokemon && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 p-6 shadow-xs">
          <h2 className="text-lg font-black text-slate-800 dark:text-slate-100 mb-2 flex items-center gap-2">
            <BookOpen size={18} className="text-indigo-600 dark:text-indigo-400" />
            大木博士的技能学术查询
          </h2>
          <p className="text-xs text-gray-500 dark:text-slate-400 mb-4">
            允许通过输入宝可梦的中文名、英文名、或全国图鉴 ID（如 #25 皮卡丘 / Pikachu）进行精准配招与招式检索。
          </p>

          {/* Search Autocomplete Box */}
          <div className="relative max-w-xl" ref={containerRef}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="输入宝可梦的名字或编号（例如：妙蛙种子 / Bulbasaur / 25）..."
                className="w-full text-xs border border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-950/40 rounded-2xl pl-11 pr-4 py-3.5 focus:outline-none focus:border-indigo-300 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-100/50 dark:focus:ring-indigo-950/50 transition-all font-normal dark:text-slate-200"
              />
            </div>

            {/* Autocomplete Suggestions Dropdown */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xl z-50 overflow-hidden divide-y divide-gray-50 dark:divide-slate-800 max-h-80 overflow-y-auto"
                >
                  {suggestions.map((poke) => {
                    const sCustom = poke.id < 0;
                    const sImg = getPokemonImageUrl(poke.id, false, sCustom);
                    return (
                      <button
                        key={`${poke.isCustom ? 'custom' : 'standard'}-${poke.id}`}
                        onClick={() => handleSelectPoke(poke)}
                        className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/55 transition-all cursor-pointer text-left"
                      >
                        <div className="flex items-center gap-3">
                          <img src={sImg} alt={poke.name} className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
                          <div>
                            <div className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                              {poke.name}
                              <span className="text-[10px] text-gray-400 dark:text-slate-500 font-mono">
                                {poke.nameEn}
                              </span>
                            </div>
                            <div className="text-[9px] text-gray-400 dark:text-slate-500 font-semibold mt-0.5">
                              {sCustom ? '自定义宝可梦' : `#${String(poke.id).padStart(3, '0')}`} · {poke.ability.split(' ')[0]}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-1">
                          {poke.types.map((t) => {
                            const badge = TYPE_STYLES[t] || TYPE_STYLES.Normal;
                            return (
                              <span
                                key={t}
                                className={`text-[8px] font-bold px-1.5 py-0.5 rounded-md border ${badge.bg} ${badge.text} ${badge.border}`}
                              >
                                {TYPE_MAP[t] || t}
                              </span>
                            );
                          })}
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Main Container */}
      {pokemon ? (
        /* Focused layout for details page embedding */
        <div className="flex flex-col space-y-4">
          {/* AI Advisor Banner inside details tab */}
          <div className="bg-gradient-to-r from-indigo-950 to-slate-900 rounded-2xl p-4 text-white shadow-xs relative overflow-hidden border border-indigo-900/30">
            <div className="absolute right-0 bottom-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl -mr-6 -mb-6 pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="text-yellow-400 animate-pulse" size={14} />
                  <span className="text-[10px] font-black tracking-wider uppercase text-indigo-200">
                    大木博士 AI 实验室
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-indigo-100 max-w-xl">
                  当前展示 PokeAPI 官方真实招式数据（非模拟）。点击「大木AI战术配招」可由大木博士 AI 为您定制战术配招建议（需配置 Gemini 密钥）。
                </p>
              </div>
              <button
                onClick={handleAIDeepQuery}
                disabled={isLoading}
                className="shrink-0 flex items-center justify-center gap-1.5 py-2 px-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-black text-[11px] rounded-xl shadow-md shadow-indigo-600/15 active:scale-98 disabled:opacity-50 transition-all cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="animate-spin" size={12} />
                    <span>学术推导中...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={12} className="text-yellow-300" />
                    <span>大木AI学术研究</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Sub Navigation Tabs and Moves List */}
          <div className="flex flex-col space-y-3">
            <div className="bg-white dark:bg-slate-900/80 rounded-2xl border border-gray-100 dark:border-slate-800/60 p-1.5 shadow-3xs flex justify-between items-center flex-wrap gap-2">
              <div className="flex gap-1">
                {[
                  { id: 'levelUp', label: '升级招式' },
                  { id: 'tutor', label: '传授招式' },
                  { id: 'tmHm', label: '技能机器' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSubTab(tab.id as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeSubTab === tab.id
                        ? 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm'
                        : 'text-gray-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 border ${
                movesSource === 'ai'
                  ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border-indigo-100 dark:border-indigo-900/50'
                  : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-100 dark:border-emerald-900/50'
              }`}>
                <span className={`w-1 h-1 rounded-full ${movesSource === 'ai' ? 'bg-indigo-500' : 'bg-emerald-500'}`} />
                数据来源: {movesSource === 'ai' ? '大木AI深度数据' : movesSource === 'real' ? 'PokeAPI 官方真实数据' : '图鉴基准离线推导'}
              </span>
            </div>

            {apiError && (
              <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/50 text-rose-800 dark:text-rose-300 rounded-xl p-3 flex items-start gap-2 text-xs">
                <AlertCircle size={15} className="shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                <div>{apiError}</div>
              </div>
            )}

            {/* Moves List table or placeholder */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-3xs overflow-hidden flex-1 flex flex-col">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-slate-800 dark:text-slate-200">
                  <thead>
                    <tr className="bg-slate-50/50 dark:bg-slate-950/30 border-b border-gray-100 dark:border-slate-800/80 text-gray-400 dark:text-slate-500 font-bold text-[10px] uppercase tracking-wider">
                      {activeSubTab === 'levelUp' && <th className="px-4 py-2.5">等级</th>}
                      {activeSubTab === 'tmHm' && <th className="px-4 py-2.5">机器</th>}
                      <th className="px-4 py-2.5">招式</th>
                      <th className="px-4 py-2.5 text-center">分类</th>
                      <th className="px-4 py-2.5 text-right">威力</th>
                      <th className="px-4 py-2.5 text-right">命中</th>
                      <th className="px-4 py-2.5 text-right">PP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 dark:divide-slate-800/50">
                    {currentMoves.length > 0 ? (
                      currentMoves.map((move, idx) => {
                        const mStyle = TYPE_STYLES[move.type] || TYPE_STYLES.Normal;
                        return (
                          <tr key={`move-p1-${move.name}-${idx}`} className="hover:bg-slate-50/30 dark:hover:bg-slate-800/20 transition-all text-xs group">
                            {/* Left specific labels */}
                            {activeSubTab === 'levelUp' && (
                              <td className="px-4 py-3 font-mono font-black text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                Lv.{move.level || 1}
                              </td>
                            )}
                            {activeSubTab === 'tmHm' && (
                              <td className="px-4 py-3 font-mono font-black text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {move.tmLabel || '—'}
                              </td>
                            )}

                            {/* Move details */}
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <span className={`text-[8px] font-black px-1.5 py-0.5 rounded border shadow-3xs shrink-0 ${mStyle.bg} ${mStyle.text} ${mStyle.border}`}>
                                  {TYPE_MAP[move.type] || move.type}
                                </span>
                                <div>
                                  <div className="font-bold text-slate-800 dark:text-slate-200">{move.name}</div>
                                  <div className="text-[9px] text-gray-400 dark:text-slate-500 font-semibold font-mono leading-none mt-0.5">{move.nameEn}</div>
                                </div>
                              </div>
                              {/* Extra description tooltip or detail */}
                              <div className="text-[10px] text-gray-400 dark:text-slate-500 mt-1 max-w-[200px] sm:max-w-xs font-normal leading-tight">
                                {move.description}
                              </div>
                            </td>

                            {/* Category */}
                            <td className="px-4 py-3 text-center">
                              <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] font-bold ${
                                move.category === '物理' || move.category === 'Physical'
                                  ? 'bg-orange-50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400 border border-orange-100 dark:border-orange-900/30'
                                  : move.category === '特殊' || move.category === 'Special'
                                  ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30'
                                  : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800'
                              }`}>
                                {move.category}
                              </span>
                            </td>

                            {/* Power */}
                            <td className="px-4 py-3 text-right font-mono font-bold text-slate-700 dark:text-slate-300">
                              {move.power}
                            </td>

                            {/* Accuracy */}
                            <td className="px-4 py-3 text-right font-mono font-bold text-slate-700 dark:text-slate-300">
                              {move.accuracy === '-' ? '-' : `${move.accuracy}%`}
                            </td>

                            {/* PP */}
                            <td className="px-4 py-3 text-right font-mono font-bold text-slate-700 dark:text-slate-300">
                              {move.pp}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={10} className="px-4 py-10 text-center text-gray-400 dark:text-slate-500">
                          <Info size={18} className="mx-auto mb-2 opacity-50" />
                          暂无此类招式数据（该宝可梦可能不以该方式习得招式）。
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Original full layout (Standalone query interface) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Side: Selected Pokemon Details Card */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 p-6 shadow-xs flex flex-col items-center relative overflow-hidden">
              {/* Top right ID badge */}
              <span className="absolute top-4 right-4 font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100/80 dark:bg-slate-950 px-2 py-1 rounded-lg border border-slate-200/50 dark:border-slate-800">
                {formattedId}
              </span>

              {/* Stage Circle Background */}
              <div className="relative w-40 h-40 flex items-center justify-center my-4">
                <div className="absolute inset-0 bg-radial from-slate-100 dark:from-slate-800 to-transparent rounded-full opacity-60" />
                <img
                  src={imageUrl}
                  alt={selectedPoke.name}
                  className="w-32 h-32 object-contain relative z-10 hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Name / Gen */}
              <div className="text-center mb-4">
                <div className="text-lg font-black text-slate-800 dark:text-slate-100 flex items-center justify-center gap-2">
                  {selectedPoke.name}
                </div>
                <div className="font-mono text-xs text-gray-400 dark:text-slate-500 font-semibold">
                  {selectedPoke.nameEn} · 第 {selectedPoke.generation || 1} 世代
                </div>
              </div>

              {/* Types Badges */}
              <div className="flex gap-1.5 mb-6">
                {selectedPoke.types.map((t) => {
                  const badge = TYPE_STYLES[t] || TYPE_STYLES.Normal;
                  return (
                    <span
                      key={t}
                      className={`text-xs font-bold px-3 py-1 rounded-xl border flex items-center gap-1 shadow-xs ${badge.bg} ${badge.text} ${badge.border}`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {TYPE_MAP[t] || t}
                    </span>
                  );
                })}
              </div>

              {/* Base Stats Panel */}
              <div className="w-full space-y-2 border-t border-gray-50 dark:border-slate-800 pt-5">
                <span className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase tracking-wider block mb-2">基本属性种族值：</span>
                {[
                  { label: '生命 HP', val: selectedPoke.stats.hp, color: 'bg-red-500' },
                  { label: '攻击 ATK', val: selectedPoke.stats.attack, color: 'bg-orange-500' },
                  { label: '防御 DEF', val: selectedPoke.stats.defense, color: 'bg-yellow-500' },
                  { label: '特攻 SPA', val: selectedPoke.stats.spAtk, color: 'bg-blue-500' },
                  { label: '特防 SPD', val: selectedPoke.stats.spDef, color: 'bg-green-500' },
                  { label: '速度 SPE', val: selectedPoke.stats.speed, color: 'bg-pink-500' },
                ].map((st) => (
                  <div key={st.label} className="flex items-center text-[10px]">
                    <span className="w-16 font-bold text-gray-500 dark:text-slate-400">{st.label}</span>
                    <span className="w-8 font-mono font-black text-slate-700 dark:text-slate-300 text-right pr-2">{st.val}</span>
                    <div className="flex-1 h-1.5 bg-slate-50 dark:bg-slate-950 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${st.color}`}
                        style={{ width: `${Math.min(100, (st.val / 150) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Advisor Card */}
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-5 text-white shadow-md relative overflow-hidden">
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -mr-10 -mb-10 pointer-events-none" />
              
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="text-yellow-400 animate-pulse" size={16} />
                  <span className="text-xs font-black tracking-wider uppercase text-indigo-200">
                    大木博士 AI 实验室
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-indigo-100">
                  当前展示 PokeAPI 官方真实招式数据（非模拟）。点击下方「大木AI战术配招」可由大木博士 AI 为您定制战术配招建议（需配置 Gemini 密钥）。
                </p>

                <button
                  onClick={handleAIDeepQuery}
                  disabled={isLoading}
                  className="w-full mt-2 flex items-center justify-center gap-1.5 py-3 px-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-black text-xs rounded-xl shadow-lg shadow-indigo-600/20 active:scale-98 disabled:opacity-50 transition-all cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="animate-spin" size={14} />
                      <span>学术推导中...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={14} className="text-yellow-300" />
                      <span>大木深度学术研究</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Moves List Category */}
          <div className="lg:col-span-8 flex flex-col space-y-4">
            {/* Sub Navigation Tabs for Move Categories */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-2 shadow-xs flex justify-between items-center">
              <div className="flex gap-1">
                {[
                  { id: 'levelUp', label: '升级招式' },
                  { id: 'tutor', label: '传授招式' },
                  { id: 'tmHm', label: '技能机器' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSubTab(tab.id as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeSubTab === tab.id
                        ? 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm'
                        : 'text-gray-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Current Source Badge */}
              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 border ${
                movesSource === 'ai'
                  ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border-indigo-100 dark:border-indigo-900/50'
                  : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-100 dark:border-emerald-900/50'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${movesSource === 'ai' ? 'bg-indigo-500' : 'bg-emerald-500'}`} />
                数据来源: {movesSource === 'ai' ? '大木AI深度数据' : movesSource === 'real' ? 'PokeAPI 官方真实数据' : '图鉴基准离线推导'}
              </span>
            </div>

            {/* API Success Notification/Error Display */}
            {apiError && (
              <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/50 text-rose-800 dark:text-rose-300 rounded-xl p-3 flex items-start gap-2 text-xs">
                <AlertCircle size={15} className="shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                <div>{apiError}</div>
              </div>
            )}

            {/* Moves List table or placeholder */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-xs overflow-hidden flex-1 flex flex-col">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-slate-800 dark:text-slate-200">
                  <thead>
                    <tr className="bg-slate-50/50 dark:bg-slate-950/30 border-b border-gray-100 dark:border-slate-800 text-gray-400 dark:text-slate-500 font-bold text-[10px] uppercase tracking-wider">
                      {activeSubTab === 'levelUp' && <th className="px-5 py-3">等级</th>}
                      {activeSubTab === 'tmHm' && <th className="px-5 py-3">机器</th>}
                      <th className="px-5 py-3">招式</th>
                      <th className="px-5 py-3 text-center">分类</th>
                      <th className="px-5 py-3 text-right">威力</th>
                      <th className="px-5 py-3 text-right">命中</th>
                      <th className="px-5 py-3 text-right">PP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 dark:divide-slate-800">
                    {currentMoves.length > 0 ? (
                      currentMoves.map((move, idx) => {
                        const mStyle = TYPE_STYLES[move.type] || TYPE_STYLES.Normal;
                        return (
                          <tr key={`move-p2-${move.name}-${idx}`} className="hover:bg-slate-50/30 dark:hover:bg-slate-800/20 transition-all text-xs group">
                            {/* Left specific labels */}
                            {activeSubTab === 'levelUp' && (
                              <td className="px-5 py-4 font-mono font-black text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                Lv.{move.level || 1}
                              </td>
                            )}
                            {activeSubTab === 'tmHm' && (
                              <td className="px-5 py-4 font-mono font-black text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {move.tmLabel || '—'}
                              </td>
                            )}

                            {/* Move details */}
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2">
                                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded border shadow-3xs ${mStyle.bg} ${mStyle.text} ${mStyle.border}`}>
                                  {TYPE_MAP[move.type] || move.type}
                                </span>
                                <div>
                                  <div className="font-bold text-slate-800 dark:text-slate-200">{move.name}</div>
                                  <div className="text-[10px] text-gray-400 dark:text-slate-500 font-semibold font-mono leading-none mt-0.5">{move.nameEn}</div>
                                </div>
                              </div>
                              {/* Extra description tooltip or detail */}
                              <div className="text-[10px] text-gray-400 dark:text-slate-500 mt-1 max-w-sm font-normal">
                                {move.description}
                              </div>
                            </td>

                            {/* Category */}
                            <td className="px-5 py-4 text-center">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold ${
                                move.category === '物理' || move.category === 'Physical'
                                  ? 'bg-orange-50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400 border border-orange-100 dark:border-orange-900/30'
                                  : move.category === '特殊' || move.category === 'Special'
                                  ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30'
                                  : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800'
                              }`}>
                                {move.category}
                              </span>
                            </td>

                            {/* Power */}
                            <td className="px-5 py-4 text-right font-mono font-bold text-slate-700 dark:text-slate-300">
                              {move.power}
                            </td>

                            {/* Accuracy */}
                            <td className="px-5 py-4 text-right font-mono font-bold text-slate-700 dark:text-slate-300">
                              {move.accuracy === '-' ? '-' : `${move.accuracy}%`}
                            </td>

                            {/* PP */}
                            <td className="px-5 py-4 text-right font-mono font-bold text-slate-700 dark:text-slate-300">
                              {move.pp}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={10} className="px-5 py-12 text-center text-gray-400 dark:text-slate-500">
                          <Info size={20} className="mx-auto mb-2 opacity-50" />
                          暂无此类招式数据（该宝可梦可能不以该方式习得招式）。
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
