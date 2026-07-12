/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Layers, Calendar, Award, CheckCircle2, BookOpen, AlertCircle, Loader2 } from 'lucide-react';
import { Pokemon } from '../types/pokemon';
import { PTCGType, PTCG_TYPE_ZH } from '../utils/ptcg';

interface PTCGCardProps {
  pokemon: Pokemon;
  isShiny?: boolean;
}

const MAP_ENERGY_LETTER_TO_TYPE: { [key: string]: PTCGType } = {
  G: 'Grass',
  R: 'Fire',
  W: 'Water',
  L: 'Lightning',
  P: 'Psychic',
  F: 'Fighting',
  D: 'Darkness',
  M: 'Metal',
  N: 'Dragon',
  C: 'Colorless'
};

export const PTCGCard: React.FC<PTCGCardProps> = ({ pokemon, isShiny = false }) => {
  type RegionType = 'CS' | 'TC' | 'JA' | 'EN';
  const [selectedRegion, setSelectedRegion] = useState<RegionType>('CS');

  // Real card states (from tcg.mik.moe API / pokemontcg.io API)
  const [realCards, setRealCards] = useState<any[]>([]);
  const [selectedRealCard, setSelectedRealCard] = useState<any | null>(null);
  const [realCardDetail, setRealCardDetail] = useState<any | null>(null);
  const [loadingRealCards, setLoadingRealCards] = useState(false);
  const [loadingRealDetail, setLoadingRealDetail] = useState(false);

  const [showHoloSparkle, setShowHoloSparkle] = useState(true);
  const [zoomedImg, setZoomedImg] = useState<string | null>(null);

  // Sorting state
  const [sortBy, setSortBy] = useState<'default' | 'latest' | 'rarity'>('default');

  const cardRef = useRef<HTMLDivElement>(null);

  // Sorting logic helper
  const getSortedCards = () => {
    const sorted = [...realCards];
    if (sortBy === 'latest') {
      sorted.sort((a, b) => {
        if (a.releaseDate && b.releaseDate) {
          return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
        }
        // Fallback: parse setCode number (e.g. "CS4a" -> 4, "CS1a" -> 1, "SV4" -> 4)
        const getSetNumber = (code: string) => {
          const numMatch = code.match(/\d+/);
          return numMatch ? parseInt(numMatch[0], 10) : 0;
        };
        const numA = getSetNumber(a.setCode || '');
        const numB = getSetNumber(b.setCode || '');
        if (numB !== numA) return numB - numA;
        
        const codeA = (a.setCode || '').toLowerCase();
        const codeB = (b.setCode || '').toLowerCase();
        if (codeB !== codeA) return codeB.localeCompare(codeA);
        
        const indexA = parseInt(a.cardIndex, 10) || 0;
        const indexB = parseInt(b.cardIndex, 10) || 0;
        return indexA - indexB;
      });
    } else if (sortBy === 'rarity') {
      const rarityRank = (rarity: string) => {
        const r = (rarity || '').toLowerCase();
        if (r.includes('ur') || r.includes('hr') || r.includes('sar')) return 10;
        if (r.includes('sr') || r.includes('ar')) return 9;
        if (r.includes('rrr') || r.includes('rr')) return 8;
        if (r.includes('r')) return 7;
        if (r.includes('uncommon') || r.includes('u')) return 5;
        if (r.includes('common') || r.includes('c')) return 3;
        return 0;
      };
      sorted.sort((a, b) => rarityRank(b.rarity) - rarityRank(a.rarity));
    }
    return sorted;
  };

  // Sync selectedRealCard when realCards or sortBy changes
  useEffect(() => {
    if (realCards.length > 0) {
      const sorted = getSortedCards();
      setSelectedRealCard(sorted[0]);
    }
  }, [realCards, sortBy]);

  // Search real cards on pokemon name/id/region change
  useEffect(() => {
    let isMounted = true;
    const loadRealCards = async () => {
      setLoadingRealCards(true);
      setRealCards([]);
      setSelectedRealCard(null);
      setRealCardDetail(null);
      try {
        const res = await fetch(`/api/ptcg-search?name=${encodeURIComponent(pokemon.name)}&nameEn=${encodeURIComponent(pokemon.nameEn)}&id=${pokemon.id}&region=${selectedRegion}`);
        if (!res.ok) throw new Error('Search failed');
        const json = await res.json();
        if (isMounted) {
          if (json.code === 200 && json.data?.list?.length > 0) {
            setRealCards(json.data.list);
          }
        }
      } catch (err) {
        console.error('Error fetching real cards:', err);
      } finally {
        if (isMounted) setLoadingRealCards(false);
      }
    };
    loadRealCards();
    return () => { isMounted = false; };
  }, [pokemon.name, pokemon.id, selectedRegion]);

  // Fetch detail of the selected real card
  useEffect(() => {
    if (!selectedRealCard) return;
    let isMounted = true;
    const loadRealDetail = async () => {
      setLoadingRealDetail(true);
      setRealCardDetail(null);
      try {
        const isEnglishParam = selectedRealCard.isEnglish ? 'true' : 'false';
        const res = await fetch(`/api/ptcg-detail?setCode=${encodeURIComponent(selectedRealCard.setCode)}&cardIndex=${encodeURIComponent(selectedRealCard.cardIndex)}&isEnglish=${isEnglishParam}&region=${selectedRegion}`);
        if (!res.ok) throw new Error('Detail fetch failed');
        const json = await res.json();
        if (isMounted && json.code === 200 && json.data) {
          setRealCardDetail(json.data);
        }
      } catch (err) {
        console.error('Error fetching real card detail:', err);
      } finally {
        if (isMounted) setLoadingRealDetail(false);
      }
    };
    loadRealDetail();
    return () => { isMounted = false; };
  }, [selectedRealCard]);

  // Format date helper
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '未知';
    try {
      const d = new Date(dateStr);
      return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
    } catch (e) {
      return dateStr;
    }
  };

  // Render Energy Symbol helper
  const renderEnergy = (type: PTCGType, sizeClass = 'w-4 h-4 text-[10px]', customKey?: string | number) => {
    const energyColors: { [key in PTCGType]: { bg: string; text: string; shadow: string; symbol: string } } = {
      Grass: { bg: 'bg-emerald-600', text: 'text-white', shadow: 'shadow-emerald-500/35', symbol: '🌿' },
      Fire: { bg: 'bg-red-500', text: 'text-white', shadow: 'shadow-red-500/35', symbol: '🔥' },
      Water: { bg: 'bg-sky-500', text: 'text-white', shadow: 'shadow-sky-500/35', symbol: '💧' },
      Lightning: { bg: 'bg-yellow-400', text: 'text-amber-950', shadow: 'shadow-yellow-400/35', symbol: '⚡' },
      Psychic: { bg: 'bg-purple-600', text: 'text-white', shadow: 'shadow-purple-500/35', symbol: '🔮' },
      Fighting: { bg: 'bg-amber-700', text: 'text-white', shadow: 'shadow-amber-700/35', symbol: '👊' },
      Darkness: { bg: 'bg-zinc-850 border border-zinc-700/35', text: 'text-white', shadow: 'shadow-zinc-800/35', symbol: '🌙' },
      Metal: { bg: 'bg-slate-400', text: 'text-slate-900', shadow: 'shadow-slate-400/35', symbol: '⚙️' },
      Dragon: { bg: 'bg-amber-500', text: 'text-white', shadow: 'shadow-amber-500/35', symbol: '🐉' },
      Colorless: { bg: 'bg-zinc-200', text: 'text-zinc-800', shadow: 'shadow-zinc-300/35', symbol: '⭐' }
    };

    const energy = energyColors[type] || energyColors.Colorless;

    return (
      <span
        key={customKey}
        className={`inline-flex items-center justify-center rounded-full font-black select-none border border-black/20 ${energy.bg} ${energy.text} ${sizeClass} shadow-xs relative overflow-hidden`}
        title={PTCG_TYPE_ZH[type]}
      >
        <span className="absolute top-0.5 left-0.5 right-0.5 h-[35%] bg-white/30 rounded-t-full pointer-events-none" />
        <span className="relative z-10 text-[72%] leading-none flex items-center justify-center">{energy.symbol}</span>
      </span>
    );
  };

  // Render cost representation from letters (e.g. 'MMC' -> [Metal, Metal, Colorless])
  const renderCostAbbr = (costStr: string) => {
    if (!costStr) return null;
    const letters = costStr.split('');
    return (
      <div className="flex gap-0.5">
        {letters.map((char, idx) => {
          const type = MAP_ENERGY_LETTER_TO_TYPE[char] || 'Colorless';
          return renderEnergy(type, 'w-4 h-4 text-[10px]', `energy-${char}-${idx}`);
        })}
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col items-center gap-4 py-2">
      {/* Language/Region selection button group */}
      <div className="w-full flex flex-col gap-1.5 max-w-lg mb-1">
        <span className="text-[11px] font-bold text-gray-500 ml-1">切换语言与版本检索卡牌：</span>
        <div className="grid grid-cols-4 gap-1.5 bg-slate-100 p-1 rounded-2xl border border-slate-200/50">
          {[
            { id: 'CS', label: '简中' },
            { id: 'TC', label: '繁中' },
            { id: 'JA', label: '日版' },
            { id: 'EN', label: '美版' }
          ].map((r) => (
            <button
              key={r.id}
              onClick={() => setSelectedRegion(r.id as RegionType)}
              className={`py-1.5 px-1 text-xs font-black rounded-xl transition-all cursor-pointer text-center border ${
                selectedRegion === r.id
                  ? 'bg-white text-indigo-600 shadow-xs border-indigo-200/40'
                  : 'text-gray-500 hover:text-gray-800 border-transparent hover:bg-white/40'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Traditional Chinese Wiki Link Box */}
        {selectedRegion === 'TC' && (
          <div className="mt-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/40 p-2.5 rounded-xl text-left flex items-center justify-between gap-2.5 shadow-2xs">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black text-amber-800 flex items-center gap-1">
                <Sparkles size={11} className="text-amber-500 animate-pulse" />
                <span>PTCG Pocket 繁体中文维基</span>
              </span>
              <p className="text-[9px] text-amber-700/95 leading-tight">
                正在检索繁中实体卡。您也可以访问「Pokémon TCG Pocket Wiki」查看最新的繁体中文卡组与特色卡面。
              </p>
            </div>
            <a
              href="https://pokemon-tcg-pocket.wiki/zh-Hans/cards"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 px-2.5 py-1.5 bg-amber-600 hover:bg-amber-700 active:scale-95 text-white text-[9px] font-black rounded-lg transition-all shadow-xs flex items-center gap-0.5 cursor-pointer"
            >
              <span>访问维基</span>
              <span className="text-[8px]">→</span>
            </a>
          </div>
        )}
      </div>

      {loadingRealCards ? (
        <div className="w-full flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
          <span className="text-sm font-bold text-gray-500">正在检索{selectedRegion === 'CS' ? '简体中文' : selectedRegion === 'TC' ? '繁体中文' : selectedRegion === 'JA' ? '日版' : '英文美版'}卡牌数据...</span>
        </div>
      ) : realCards.length === 0 ? (
        <div className="w-full flex flex-col items-center gap-4 py-8 max-w-md mx-auto">
          <div className="bg-amber-50 border border-amber-200/60 rounded-3xl p-6 text-center shadow-xs flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
              <AlertCircle size={24} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-black text-amber-900">未找到「{pokemon.name}」的实体卡牌</span>
              <p className="text-xs text-amber-700/90 leading-relaxed mt-1">
                抱歉，未能在当前选择的{selectedRegion === 'CS' ? '简体中文' : selectedRegion === 'TC' ? '繁体中文' : selectedRegion === 'JA' ? '日版' : '英文美版'}卡库中检索到对应的卡牌数据。
              </p>
              <p className="text-[11px] text-amber-600/80 leading-normal mt-2">
                这通常是由于该宝可梦在当前版本暂未发售卡牌，或者它属于自定义 / 虚构宝可梦。
              </p>
            </div>
          </div>
        </div>
      ) : (
        <React.Fragment>
          {/* Real Cards Carousel / Selection Slider */}
          <div className="w-full flex flex-col gap-1.5 max-w-lg">
            <div className="flex justify-between items-center ml-1">
              <span className="text-[11px] font-bold text-gray-500">选择卡牌款式：</span>
              
              {/* Card Sorting Controls */}
              <div className="flex gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200/60 text-[10px]">
                {[
                  { id: 'default', label: '默认' },
                  { id: 'latest', label: '最新发布' },
                  { id: 'rarity', label: '罕贵度' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSortBy(opt.id as any)}
                    className={`px-2 py-0.5 font-bold rounded-md transition-all cursor-pointer ${
                      sortBy === opt.id
                        ? 'bg-indigo-600 text-white shadow-xs font-black'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-300">
              {getSortedCards().map((card, idx) => {
                const isSelected = selectedRealCard && selectedRealCard.setCode === card.setCode && selectedRealCard.cardIndex === card.cardIndex;
                return (
                  <button
                    key={`${card.setCode}-${card.cardIndex}-${idx}`}
                    onClick={() => {
                      setSelectedRealCard(card);
                    }}
                    className={`flex-none p-1.5 rounded-xl border text-left transition-all max-w-[140px] cursor-pointer flex gap-1.5 items-center ${
                      isSelected
                        ? 'bg-indigo-500 text-white border-indigo-600 shadow-md scale-102'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    <div className="w-10 h-14 rounded-md bg-slate-100 overflow-hidden flex-none relative">
                      <img
                        src={card.imageUrl || `https://tcg.mik.moe/static/img/${card.setCode}/${card.cardIndex}.png`}
                        alt={card.cardName}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="truncate flex flex-col justify-between h-full py-0.5">
                      <span className="text-[11px] font-black truncate max-w-[70px]">{card.cardName}</span>
                      <span className={`text-[8.5px] font-mono leading-none ${isSelected ? 'text-indigo-200' : 'text-gray-400'}`}>
                        {card.setCode} #{card.cardIndex}
                      </span>
                      <span className={`text-[8px] font-bold ${isSelected ? 'text-amber-300' : 'text-indigo-600'}`}>
                        {card.rarity || '无标记'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card Stage container */}
          <div className="w-[290px] h-[405px] relative">
            <div
              ref={cardRef}
              className="w-full h-full relative rounded-[18px] shadow-2xl select-none cursor-zoom-in group active:scale-98 transition-transform"
              onClick={() => {
                if (selectedRealCard) {
                  const imgUrl = selectedRealCard.imageUrl || `https://tcg.mik.moe/static/img/${selectedRealCard.setCode}/${selectedRealCard.cardIndex}.png`;
                  setZoomedImg(imgUrl);
                }
              }}
            >
              {/* FRONT SIDE */}
              <div
                className="absolute inset-0 w-full h-full rounded-[18px] overflow-hidden p-0 border-0 bg-slate-950 shadow-2xl"
              >
                {selectedRealCard && (
                  <div className="relative w-full h-full overflow-hidden rounded-[18px]">
                    <img
                      src={selectedRealCard.imageUrl || `https://tcg.mik.moe/static/img/${selectedRealCard.setCode}/${selectedRealCard.cardIndex}.png`}
                      alt={selectedRealCard.cardName}
                      className="w-full h-full object-fill rounded-[18px]"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Hover Overlay Zoom Indicator */}
                    <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-30 pointer-events-none rounded-[18px]">
                      <span className="text-white text-xs font-black bg-black/60 px-3.5 py-2 rounded-full backdrop-blur-xs border border-white/20 shadow-lg flex items-center gap-1 animate-pulse">
                        🔍 点击查看高清原图
                      </span>
                    </div>

                    {/* Holographic foil overlay on card front */}
                    {showHoloSparkle && (
                      <div
                        className="absolute inset-0 rounded-[18px] bg-[linear-gradient(115deg,transparent_20%,rgba(255,255,255,0.15)_30%,rgba(255,223,128,0.25)_40%,rgba(128,255,255,0.25)_50%,transparent_60%)] mix-blend-color-dodge pointer-events-none z-20"
                        style={{
                          backgroundPosition: '50% 50%'
                        }}
                      />
                    )}

                    {/* Sparkle background element */}
                    {showHoloSparkle && (
                      <div className="absolute inset-0 rounded-[18px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-black/0 to-white/5 pointer-events-none mix-blend-overlay z-20" />
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Real Card Details Sheet - Highly detailed, premium datagrid */}
          {selectedRealCard && realCardDetail && (
            <div className="w-full max-w-lg mt-4 bg-slate-50 border border-slate-100 rounded-2xl p-4 shadow-xs text-gray-700 flex flex-col gap-4">
              <div className="border-b border-slate-200/80 pb-2.5 flex justify-between items-center">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-black text-slate-800">{realCardDetail.name}</span>
                    {realCardDetail.pokemonAttr?.stage && (
                      <span className="text-[9px] font-bold bg-slate-200/75 px-1.5 py-0.5 rounded text-slate-600 uppercase">
                        {realCardDetail.pokemonAttr.stage}
                      </span>
                    )}
                  </div>
                  {realCardDetail.nameEn && (
                    <span className="text-[10px] font-medium text-slate-400 font-mono">{realCardDetail.nameEn}</span>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  {realCardDetail.pokemonAttr?.hp && (
                    <span className="text-xs font-black text-slate-600">
                      HP <span className="text-sm text-indigo-600 font-mono font-extrabold">{realCardDetail.pokemonAttr.hp}</span>
                    </span>
                  )}
                  {realCardDetail.pokemonAttr?.energyType && 
                    renderEnergy(MAP_ENERGY_LETTER_TO_TYPE[realCardDetail.pokemonAttr.energyType] || 'Colorless', 'w-5 h-5 text-[11px]', 'card-energy-type')
                  }
                </div>
              </div>

              {/* Details Fields */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 bg-white/60 p-2 rounded-xl border border-slate-100">
                  <Calendar size={13} className="text-indigo-500" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-400 leading-none">发售日期</span>
                    <span className="font-bold text-slate-700 mt-0.5">{formatDate(realCardDetail.releaseDate)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-white/60 p-2 rounded-xl border border-slate-100">
                  <Award size={13} className="text-amber-500 animate-pulse" />
                  <div className="flex flex-col text-left">
                    <span className="text-[9px] text-gray-400 leading-none">稀有度 | 画师</span>
                    <span className="font-bold text-slate-700 mt-0.5 truncate max-w-[120px]">
                      {realCardDetail.rarity || '无标记'} | {realCardDetail.artist || '未知'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-white/60 p-2 rounded-xl border border-slate-100">
                  <BookOpen size={13} className="text-indigo-500" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-400 leading-none">卡牌卡包编号</span>
                    <span className="font-mono font-bold text-slate-700 mt-0.5">{realCardDetail.setCode} - {realCardDetail.cardIndex}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-white/60 p-2 rounded-xl border border-slate-100">
                  <CheckCircle2 size={13} className="text-emerald-500" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-gray-400 leading-none">标准赛制合法性</span>
                    <span className="font-bold mt-0.5 flex items-center gap-1">
                      {realCardDetail.regulationLegal?.standard ? (
                        <span className="text-emerald-600 font-extrabold">✓ 允许使用</span>
                      ) : (
                        <span className="text-rose-500 font-extrabold">✗ 禁止使用</span>
                      )}
                      {realCardDetail.regulationMark && (
                        <span className="text-[9px] bg-slate-200 text-slate-700 px-1 rounded-sm font-black font-mono">
                          {realCardDetail.regulationMark}
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Attacks and Abilities details */}
              <div className="flex flex-col gap-2 border-t border-slate-200/50 pt-3">
                <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  ⚔️ 技能与特性详情
                </span>

                {/* Description/Rules Text */}
                {realCardDetail.description && (
                  <div className="bg-slate-100/50 rounded-xl p-2.5 text-[11px] leading-relaxed text-gray-600 border border-slate-200/30 whitespace-pre-line">
                    {realCardDetail.description}
                  </div>
                )}

                {realCardDetail.pokemonAttr?.attack?.length > 0 && (
                  <div className="flex flex-col gap-2 mt-1">
                    {realCardDetail.pokemonAttr.attack.map((att: any, idx: number) => (
                      <div key={idx} className="bg-white p-2.5 rounded-xl border border-slate-100 flex flex-col gap-1">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-1.5">
                            {renderCostAbbr(att.cost)}
                            <span className="text-[11px] font-black text-slate-800">{att.name}</span>
                          </div>
                          {att.damage && (
                            <span className="text-xs font-black font-mono text-indigo-600">{att.damage}</span>
                          )}
                        </div>
                        {att.text && (
                          <p className="text-[10px] text-gray-500 leading-normal whitespace-pre-line pl-1.5 border-l border-indigo-200/80">
                            {att.text}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Source Attribution */}
              <div className="text-[9px] text-gray-400 text-center border-t border-slate-200/50 pt-2 flex items-center justify-center gap-1">
                <span>数据源：</span>
                {realCardDetail.isEnglish ? (
                  <a href="https://pokemontcg.io" target="_blank" rel="noreferrer" className="text-indigo-500 hover:underline font-bold">
                    pokemontcg.io (官方英文卡牌数据)
                  </a>
                ) : (
                  <a href="https://tcg.mik.moe" target="_blank" rel="noreferrer" className="text-indigo-500 hover:underline font-bold">
                    tcg.mik.moe (简体/繁体/日文官方卡牌数据)
                  </a>
                )}
              </div>
            </div>
          )}
        </React.Fragment>
      )}

      {/* HD Card Zoom Modal */}
      {zoomedImg && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div
            className="fixed inset-0 bg-neutral-950/85 backdrop-blur-md cursor-zoom-out"
            onClick={() => setZoomedImg(null)}
          />
          <div className="relative z-10 max-w-full max-h-full flex items-center justify-center">
            <button
              onClick={() => setZoomedImg(null)}
              className="absolute -top-12 right-0 md:-top-4 md:-right-12 p-2 rounded-full bg-white/10 hover:bg-white/25 border border-white/25 text-white transition-all cursor-pointer z-20 flex items-center justify-center"
              title="关闭"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <img
              src={zoomedImg}
              alt="HD Card"
              className="max-w-full max-h-[85vh] object-contain rounded-[24px] shadow-2xl border border-white/10 select-none animate-scale-up"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </div>
  );
};
