/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Scale, Ruler, Zap, BookOpen, Layers, Loader2 } from 'lucide-react';
import { Pokemon } from '../types/pokemon';
import { POKEMON_LIST, TYPE_MAP, TYPE_STYLES, getTypeWeaknesses } from '../data/pokemon';
import { PTCGCard } from './PTCGCard';
import { MovesQuery } from './MovesQuery';
import { getPokemonImageUrl } from '../utils/pokemonImage';
import { translateAbility, ABILITY_ZH } from '../data/abilities_zh';
import { ABILITY_DESC } from '../data/abilityDesc';
import { isGigantamax } from '../data/gigantamax';
import { PokemonFusionImage } from './PokemonFusionImage';

interface PokemonDetailProps {
  pokemon: Pokemon;
  onClose: () => void;
  onSelectPokemon: (pokemon: Pokemon) => void;
  team: Pokemon[];
  onAddToTeam: (pokemon: Pokemon) => void;
  onRemoveFromTeam: (pokemonId: number) => void;
}

export const PokemonDetail: React.FC<PokemonDetailProps> = ({
  pokemon,
  onClose,
  onSelectPokemon,
  team,
  onAddToTeam,
  onRemoveFromTeam
}) => {
  const [currentMegaIndex, setCurrentMegaIndex] = useState<number | null>(null);
  const [currentFormIndex, setCurrentFormIndex] = useState<number | null>(null);
  const [isShiny, setIsShiny] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'moves' | 'ptcg'>('info');
  const [realDetails, setRealDetails] = useState<Pokemon | null>(null);
  const [loadingRealDetails, setLoadingRealDetails] = useState(false);

  const { id, isCustom } = pokemon;

  // Ability explanation states and handler
  const [selectedAbility, setSelectedAbility] = useState<string | null>(null);
  const [abilityExplanation, setAbilityExplanation] = useState<string | null>(null);
  const [loadingExplanation, setLoadingExplanation] = useState(false);

  const handleAbilityClick = (slug?: string) => {
    if (!slug) return;
    // Use the official PokeAPI Chinese explanation baked in at build time — no
    // network call and always correct (unlike the old Gemini / keyword-guess path).
    setSelectedAbility(slug);
    setAbilityExplanation(ABILITY_DESC[slug] || '暂无该特性的官方中文解释。');
    setLoadingExplanation(false);
  };

  React.useEffect(() => {
    setRealDetails(null);
    // Reset mega / form selections when switching to a different Pokémon so a
    // stale index can't bleed into the newly opened species.
    setCurrentMegaIndex(null);
    setCurrentFormIndex(null);
    if (isCustom) return;

    let isMounted = true;
    setLoadingRealDetails(true);

    fetch(`/api/pokemon-details/${pokemon.id}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch details');
        return res.json();
      })
      .then(data => {
        if (isMounted) {
          setRealDetails(data);
          setLoadingRealDetails(false);
        }
      })
      .catch(err => {
        console.warn('Could not fetch real details:', err);
        if (isMounted) {
          setLoadingRealDetails(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [pokemon.id, isCustom]);

  // Fetch real abilities (including hidden) from PokeAPI
  const [abilitiesList, setAbilitiesList] = useState<{ nameEn: string; isHidden: boolean }[] | null>(null);
  const [abilitiesLoading, setAbilitiesLoading] = useState(false);
  React.useEffect(() => {
    if (isCustom) {
      setAbilitiesList(null);
      return;
    }
    let isMounted = true;
    setAbilitiesLoading(true);
    setAbilitiesList(null);
    fetch(`/api/pokemon-abilities/${pokemon.id}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: any) => {
        if (isMounted) {
          setAbilitiesList(data.abilities || []);
          setAbilitiesLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) setAbilitiesLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [pokemon.id, isCustom]);

  // NOTE: description is intentionally NOT taken from `realDetails`. The local
  // POKEMON_LIST already carries an authoritative description (hand-curated zh for
  // Gen 1, official PokeAPI flavor text for the rest), so reading it synchronously
  // from `pokemon` avoids the async flash/jump where the text swaps after load.
  const basePokemon: Pokemon = realDetails ? {
    ...pokemon,
    name: realDetails.name,
    nameEn: realDetails.nameEn,
    types: realDetails.types,
    stats: realDetails.stats,
    height: realDetails.height,
    weight: realDetails.weight,
    ability: realDetails.ability,
  } : pokemon;

  const isMegaActive = currentMegaIndex !== null && basePokemon.megaEvolutions && basePokemon.megaEvolutions[currentMegaIndex] !== undefined;
  const activeMega = isMegaActive ? basePokemon.megaEvolutions![currentMegaIndex!] : null;

  // Alternate forms (regional / Gigantamax / other) take precedence below Mega,
  // but above the base species. Zygarde (#718) has its own special Mega switcher
  // that already covers its forms, so it is excluded here to avoid duplication.
  const isFormActive = currentFormIndex !== null && pokemon.id !== 718 && basePokemon.forms && basePokemon.forms[currentFormIndex] !== undefined;
  const activeForm = isFormActive ? basePokemon.forms![currentFormIndex!] : null;

  const activePokemon: Pokemon = activeMega ? {
    id: activeMega.id,
    name: activeMega.name,
    nameEn: activeMega.nameEn,
    types: activeMega.types,
    stats: activeMega.stats,
    height: activeMega.height,
    weight: activeMega.weight,
    ability: activeMega.ability,
    description: activeMega.description,
    isCustom: basePokemon.isCustom,
    generation: basePokemon.generation,
    evolutionChain: basePokemon.evolutionChain
  } : activeForm ? {
    id: basePokemon.id,
    name: basePokemon.name,
    nameEn: activeForm.nameEn,
    types: activeForm.types,
    stats: activeForm.stats,
    height: activeForm.height,
    weight: activeForm.weight,
    ability: activeForm.ability,
    description: basePokemon.description,
    isCustom: basePokemon.isCustom,
    generation: basePokemon.generation,
    evolutionChain: basePokemon.evolutionChain
  } : basePokemon;

  const { name: rawName, nameEn: rawNameEn, types: rawTypes, stats: rawStats, height: rawHeight, weight: rawWeight, ability: rawAbility, description: rawDescription, abilities: rawAbilities, evolutionChain } = activePokemon;

  const name = rawName || pokemon.name || '未命名宝可梦';
  const nameEn = rawNameEn || pokemon.nameEn || 'Unknown';
  const types = (rawTypes && rawTypes.length > 0) ? rawTypes : (pokemon.types && pokemon.types.length > 0 ? pokemon.types : ['Normal']);
  const stats = rawStats || pokemon.stats || { hp: 50, attack: 50, defense: 50, spAtk: 50, spDef: 50, speed: 50 };
  const height = typeof rawHeight === 'number' ? rawHeight : (pokemon.height || 1.0);
  const weight = typeof rawWeight === 'number' ? rawWeight : (pokemon.weight || 10.0);
  const ability = rawAbility || pokemon.ability || '普通特性';
  const description = rawDescription || pokemon.description || '暂无图鉴介绍。';

  const safeActivePokemon: Pokemon = {
    ...activePokemon,
    name,
    nameEn,
    types,
    stats,
    height,
    weight,
    ability,
    description,
  };

  const formattedId = isCustom ? 'Fakemon' : `#${String(id).padStart(3, '0')}`;
  const primaryType = types[0] || 'Normal';
  const themeStyle = TYPE_STYLES[primaryType] || TYPE_STYLES.Normal;
  const isLightBg = ['Normal', 'Electric', 'Ice', 'Flying', 'Fairy'].includes(primaryType);

  // Image source based on Shiny toggle and custom status
  const imageUrl = activePokemon.imageUrl || getPokemonImageUrl(activePokemon.id, isShiny, isCustom);

  // Forms (regional / Gigantamax / other) carry absolute official-artwork URLs,
  // so they bypass getPokemonImageUrl entirely and override the base image.
  const formImageUrl = activeForm ? activeForm.imageUrl : null;
  const formShinyUrl = activeForm ? activeForm.shinyImageUrl : null;

  // Heading / alt-text name reflects the active form label when one is selected.
  const headingName = activeForm ? `${name} · ${activeForm.formLabelZh}` : name;

  // Calculate stats percentage for bar displays (Max 250 based on Chansey HP)
  const maxStat = 180;
  const getPercentage = (val: number) => Math.min(100, (val / maxStat) * 100);

  // Dynamic Type Weaknesses
  const weaknesses = getTypeWeaknesses(types);
  const doubleWeak: string[] = []; // 4x damage
  const weak: string[] = [];       // 2x damage
  const resist: string[] = [];     // 0.5x damage
  const heavyResist: string[] = [];// 0.25x damage
  const immune: string[] = [];     // 0x damage

  Object.entries(weaknesses).forEach(([type, multiplier]) => {
    if (multiplier >= 4) doubleWeak.push(type);
    else if (multiplier === 2) weak.push(type);
    else if (multiplier === 0.5) resist.push(type);
    else if (multiplier <= 0.25 && multiplier > 0) heavyResist.push(type);
    else if (multiplier === 0) immune.push(type);
  });

  // Fetch evolution details
  const evoPokemon = evolutionChain
    ? POKEMON_LIST.filter(p => evolutionChain.includes(p.id)).sort((a, b) => {
        const idxA = evolutionChain.indexOf(a.id);
        const idxB = evolutionChain.indexOf(b.id);
        return (idxA !== -1 ? idxA : a.id) - (idxB !== -1 ? idxB : b.id);
      })
    : [];

  const statLabels = [
    { key: 'hp', label: '生命 HP', color: 'bg-emerald-500', value: stats.hp },
    { key: 'attack', label: '攻击 ATK', color: 'bg-rose-500', value: stats.attack },
    { key: 'defense', label: '防御 DEF', color: 'bg-amber-500', value: stats.defense },
    { key: 'spAtk', label: '特攻 SATK', color: 'bg-indigo-500', value: stats.spAtk },
    { key: 'spDef', label: '特防 SDEF', color: 'bg-blue-500', value: stats.spDef },
    { key: 'speed', label: '速度 SPE', color: 'bg-pink-500', value: stats.speed },
  ];

  const totalStats = (Object.values(stats) as number[]).reduce((a, b) => a + b, 0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-neutral-900 cursor-pointer"
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]"
        >
          {/* Universal Close Button in Top-Right Corner */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 p-2 rounded-full transition-all cursor-pointer shadow-xs md:shadow-none bg-black/20 hover:bg-black/35 text-white md:bg-transparent md:hover:bg-slate-100 md:text-slate-400 md:hover:text-slate-600"
            title="关闭"
          >
            <X size={20} />
          </button>

          {/* Left Panel: Art and Profile */}
          <div className={`md:w-5/12 p-3 md:p-6 pb-2 md:pb-6 flex flex-col justify-between items-center ${themeStyle.text} relative ${themeStyle.bg} border-b md:border-b-0 md:border-r ${themeStyle.border}`}>
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/20 via-black/0 to-black/20 pointer-events-none" />

            {/* Profile Header */}
            <div className="w-full flex justify-between items-center z-10 mb-1 md:mb-2">
              <span className="font-mono text-xs md:text-sm font-bold bg-current/15 px-2 py-0.5 md:px-3 md:py-1 rounded-full border border-current/15">
                {formattedId}
              </span>
            </div>

            {/* Art Canvas */}
            <div className="flex-1 flex items-center justify-center py-2 md:py-4 min-h-[130px] md:min-h-[260px] max-h-[170px] md:max-h-[340px] w-full z-10 relative gap-3 md:gap-6">
              {/* Radial glow */}
              <div className="absolute h-24 md:h-48 w-24 md:h-48 rounded-full bg-white/5 blur-3xl pointer-events-none" />

              {/* Left: Normal */}
              <div className="flex flex-col items-center justify-center relative group">
                <span className="text-[9px] md:text-[10px] font-mono font-medium text-current/75 bg-current/10 px-2 py-0.5 rounded-md border border-current/10 mb-1.5 select-none">
                  普通形态
                </span>
                <div className="h-20 w-20 md:h-36 md:w-36 flex items-center justify-center relative">
                  {activePokemon.isFusion && activePokemon.fusionParents && !activePokemon.imageUrl ? (
                    <PokemonFusionImage
                      idA={activePokemon.fusionParents.idA}
                      idB={activePokemon.fusionParents.idB}
                      isCustomA={activePokemon.fusionParents.isCustomA}
                      isCustomB={activePokemon.fusionParents.isCustomB}
                      imageUrlA={activePokemon.fusionParents.imageUrlA}
                      imageUrlB={activePokemon.fusionParents.imageUrlB}
                      size="lg"
                      isShiny={false}
                    />
                  ) : (
                    <motion.img
                      initial={{ scale: 0.85, opacity: 0, y: 5 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      src={formImageUrl ?? (activePokemon.imageUrl || getPokemonImageUrl(activePokemon.id, false, isCustom))}
                      alt={`${headingName} 普通`}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      fetchPriority="high"
                      className="h-full w-full object-contain filter drop-shadow-xl z-10 transition-transform duration-300 hover:scale-105"
                    />
                  )}
                </div>
              </div>

              {/* Divider */}
              <div className="h-12 w-[1px] bg-current/15 self-center" />

              {/* Right: Shiny */}
              <div className="flex flex-col items-center justify-center relative group">
                <span className={`text-[9px] md:text-[10px] font-mono font-medium px-2 py-0.5 rounded-md mb-1.5 select-none flex items-center gap-0.5 ${
                  isLightBg
                    ? 'text-amber-700 bg-amber-500/15 border border-amber-500/35'
                    : 'text-yellow-300/90 bg-yellow-500/15 border border-yellow-500/20'
                }`}>
                  <span className="animate-pulse">闪光形态</span>
                </span>
                <div className="h-20 w-20 md:h-36 md:w-36 flex items-center justify-center relative">
                  {activePokemon.isFusion && activePokemon.fusionParents && !activePokemon.imageUrl ? (
                    <PokemonFusionImage
                      idA={activePokemon.fusionParents.idA}
                      idB={activePokemon.fusionParents.idB}
                      isCustomA={activePokemon.fusionParents.isCustomA}
                      isCustomB={activePokemon.fusionParents.isCustomB}
                      imageUrlA={activePokemon.fusionParents.imageUrlA}
                      imageUrlB={activePokemon.fusionParents.imageUrlB}
                      size="lg"
                      isShiny={true}
                    />
                  ) : (
                    <motion.img
                      initial={{ scale: 0.85, opacity: 0, y: 5 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.05 }}
                      src={
                        formShinyUrl ?? (activePokemon.imageUrl ? activePokemon.imageUrl : getPokemonImageUrl(activePokemon.id, true, isCustom))
                      }
                      alt={`${headingName} 闪光`}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      fetchPriority="high"
                      className={`h-full w-full object-contain filter drop-shadow-xl z-10 transition-transform duration-300 hover:scale-105 ${
                        activePokemon.imageUrl ? 'hue-rotate-[140deg] saturate-[1.4] brightness-105' : ''
                      }`}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Profile Footer */}
            <div className="w-full text-center z-10 mt-auto">
              <h2 className="text-lg md:text-3xl font-extrabold tracking-wide mb-0.5 drop-shadow-sm">
                {headingName}
              </h2>
              <p className="font-mono text-[10px] md:text-sm text-current/80 tracking-wider font-semibold mb-1 md:mb-2">
                {nameEn}
              </p>

              {/* Generation & Custom Badges */}
              <div className="flex justify-center gap-1 mb-1.5 md:mb-4">
                <span className="text-[9px] uppercase font-bold tracking-wider bg-current/10 text-current/90 px-2 md:px-2.5 py-0.5 md:py-1 rounded-md border border-current/10">
                  第 {pokemon.generation || 1} 世代
                </span>
                {isCustom && (
                  <span className={`text-[9px] uppercase font-bold tracking-wider px-2 md:px-2.5 py-0.5 md:py-1 rounded-md ${
                    isLightBg
                      ? 'bg-indigo-500/15 text-indigo-700 border border-indigo-500/30'
                      : 'bg-indigo-500/45 text-white border border-indigo-400/20'
                  }`}>
                    AI 创造
                  </span>
                )}
                {isGigantamax(pokemon.id) && (
                  <span className={`text-[9px] uppercase font-bold tracking-wider px-2 md:px-2.5 py-0.5 md:py-1 rounded-md ${
                    isLightBg
                      ? 'bg-fuchsia-500/15 text-fuchsia-700 border border-fuchsia-500/30'
                      : 'bg-fuchsia-500/45 text-white border border-fuchsia-400/20'
                  }`}>
                    可超极巨化
                  </span>
                )}
              </div>

              {/* Type Badges */}
              <div className="flex justify-center gap-1 md:gap-2">
                {types.map((type) => {
                  const style = TYPE_STYLES[type] || TYPE_STYLES.Normal;
                  const zhType = TYPE_MAP[type] || type;
                  return (
                    <span
                      key={type}
                      className={`text-[10px] md:text-xs font-bold px-2.5 py-0.5 md:px-4 md:py-1 rounded-md border shadow-xs transition-all ${style.bg} ${style.text} ${style.border} ${style.glow}`}
                    >
                      {zhType}
                    </span>
                  );
                })}
              </div>

              {/* Mega Evolution Switcher */}
              {pokemon.megaEvolutions && pokemon.megaEvolutions.length > 0 && (
                <div className={`mt-1.5 md:mt-4 p-1 rounded-xl w-full max-w-[340px] mx-auto flex flex-wrap gap-1 z-10 shadow-inner justify-center ${
                  isLightBg
                    ? 'bg-neutral-800/10 border border-neutral-700/10'
                    : 'bg-black/25 border border-white/10'
                }`}>
                  {pokemon.id === 718 ? (
                    // Specialized order for Zygarde from smallest to largest: Cell (idx 0), Core (idx 1), 10% (idx 2), 50% (null), Complete (idx 3)
                    (() => {
                      const zygardeOrder = [
                        { index: 0, label: '细胞' },
                        { index: 1, label: '核心' },
                        { index: 2, label: '10%形态' },
                        { index: null, label: '50%形态' },
                        { index: 3, label: '完全体形态' },
                        { index: 4, label: 'MEGA形态' },
                      ];
                      return zygardeOrder.map((form) => {
                        const isActive = currentMegaIndex === form.index;
                        return (
                          <button
                            key={form.label}
                            onClick={() => { setCurrentFormIndex(null); setCurrentMegaIndex(form.index); }}
                            className={`flex-1 min-w-[70px] py-1 px-1.5 rounded-lg text-[11px] md:text-xs font-bold transition-all cursor-pointer text-center ${
                              isActive
                                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-xs font-extrabold'
                                : (isLightBg ? 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-800/10' : 'text-white/70 hover:text-white hover:bg-white/5')
                            }`}
                          >
                            {form.label}
                          </button>
                        );
                      });
                    })()
                  ) : (
                    <>
                      <button
                        onClick={() => { setCurrentFormIndex(null); setCurrentMegaIndex(null); }}
                        className={`flex-1 min-w-[70px] py-1 px-1.5 rounded-lg text-[11px] md:text-xs font-bold transition-all cursor-pointer text-center ${
                          currentMegaIndex === null
                            ? (isLightBg ? 'bg-neutral-800 text-white shadow-xs font-extrabold' : 'bg-white text-gray-950 shadow-xs font-extrabold')
                            : (isLightBg ? 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-800/10' : 'text-white/70 hover:text-white hover:bg-white/5')
                        }`}
                      >
                        普通形态
                      </button>
                      {pokemon.megaEvolutions.map((mega, idx) => (
                        <button
                          key={mega.id}
                          onClick={() => { setCurrentFormIndex(null); setCurrentMegaIndex(idx); }}
                          className={`flex-1 min-w-[70px] py-1 px-1.5 rounded-lg text-[11px] md:text-xs font-bold transition-all cursor-pointer text-center ${
                            currentMegaIndex === idx
                              ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-xs font-extrabold'
                              : (isLightBg ? 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-800/10' : 'text-white/70 hover:text-white hover:bg-white/5')
                          }`}
                        >
                          {(() => {
                            const nameUpper = mega.nameEn.toUpperCase();
                            if (nameUpper.endsWith(' Z')) return 'MEGA Z';
                            if (nameUpper.endsWith(' Y')) return 'MEGA Y';
                            if (nameUpper.endsWith(' X')) return 'MEGA X';
                            if (mega.name.includes('原始') || nameUpper.includes('ORIGINAL')) return '原始形态';
                            return 'MEGA';
                          })()}
                        </button>
                      ))}
                    </>
                  )}
                </div>
              )}

              {/* Alternate Forms Switcher (regional / Gigantamax / other) */}
              {pokemon.id !== 718 && pokemon.forms && pokemon.forms.length > 0 && (
                <div className={`mt-1.5 md:mt-3 p-1 rounded-xl w-full max-w-[340px] mx-auto flex flex-wrap gap-1 z-10 shadow-inner justify-center ${
                  isLightBg
                    ? 'bg-neutral-800/10 border border-neutral-700/10'
                    : 'bg-black/25 border border-white/10'
                }`}>
                  <button
                    onClick={() => { setCurrentMegaIndex(null); setCurrentFormIndex(null); }}
                    className={`flex-1 min-w-[70px] py-1 px-1.5 rounded-lg text-[11px] md:text-xs font-bold transition-all cursor-pointer text-center ${
                      currentFormIndex === null
                        ? (isLightBg ? 'bg-teal-600 text-white shadow-xs font-extrabold' : 'bg-teal-500 text-white shadow-xs font-extrabold')
                        : (isLightBg ? 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-800/10' : 'text-white/70 hover:text-white hover:bg-white/5')
                    }`}
                  >
                    基础形态
                  </button>
                  {pokemon.forms.map((form, idx) => (
                    <button
                      key={form.slug}
                      onClick={() => { setCurrentMegaIndex(null); setCurrentFormIndex(idx); }}
                      className={`flex-1 min-w-[70px] py-1 px-1.5 rounded-lg text-[11px] md:text-xs font-bold transition-all cursor-pointer text-center ${
                        currentFormIndex === idx
                          ? (isLightBg ? 'bg-teal-600 text-white shadow-xs font-extrabold' : 'bg-teal-500 text-white shadow-xs font-extrabold')
                          : (isLightBg ? 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-800/10' : 'text-white/70 hover:text-white hover:bg-white/5')
                      }`}
                    >
                      {form.formLabelZh}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Scrollable Stats & Lore */}
          <div className="md:w-7/12 p-6 overflow-y-auto flex-1 flex flex-col">
            {/* Header and Tab Switcher */}
            <div className="flex justify-between items-center mb-5 border-b border-gray-100 pb-3 gap-3">
              <div className="flex bg-slate-100/80 p-0.5 rounded-xl border border-slate-200/50">
                <button
                  onClick={() => setActiveTab('info')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'info'
                      ? 'bg-white text-indigo-600 shadow-xs'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <BookOpen size={13} />
                  <span>详细资料</span>
                </button>
                <button
                  onClick={() => setActiveTab('moves')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'moves'
                      ? 'bg-white text-indigo-600 shadow-xs'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <Zap size={13} />
                  <span>技能查询</span>
                </button>
                <button
                  onClick={() => setActiveTab('ptcg')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'ptcg'
                      ? 'bg-white text-indigo-600 shadow-xs'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <Layers size={13} />
                  <span>PTCG卡牌</span>
                </button>
              </div>
            </div>

            {activeTab === 'info' && (
              <React.Fragment>
                {/* Database Sync Notification */}
                {loadingRealDetails && (
                  <div className="mb-4 flex items-center gap-2 text-xs text-indigo-600 bg-indigo-50/75 border border-indigo-100/80 py-2 px-3.5 rounded-xl animate-pulse">
                    <Sparkles size={12} className="animate-spin text-indigo-500 shrink-0" />
                    <span>正在连接大木博士研究数据库，同步最新的全国图鉴宝可梦详细资料...</span>
                  </div>
                )}
                {!loadingRealDetails && realDetails && (
                  <div className="mb-4 flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50/75 border border-emerald-100/80 py-2 px-3.5 rounded-xl">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
                    <span>大木博士研究数据库数据同步成功：该宝可梦的种族值、身高体重、特性已更新。</span>
                  </div>
                )}

                {/* Lore and physical specifications */}
                <section className="mb-6 bg-slate-50/70 border border-slate-100 rounded-2xl p-4">
              <p className="text-gray-600 text-sm leading-relaxed mb-4 font-normal">
                {description}
              </p>

              <div className="grid grid-cols-3 gap-3 text-center text-xs">
                <div className="bg-white border border-gray-100 p-2.5 rounded-xl shadow-xs">
                  <div className="flex justify-center text-indigo-500 mb-1">
                    <Ruler size={15} />
                  </div>
                  <span className="text-gray-400 block mb-0.5">身高</span>
                  <span className="font-mono font-bold text-gray-700">{height} m</span>
                </div>
                <div className="bg-white border border-gray-100 p-2.5 rounded-xl shadow-xs">
                  <div className="flex justify-center text-amber-500 mb-1">
                    <Scale size={15} />
                  </div>
                  <span className="text-gray-400 block mb-0.5">体重</span>
                  <span className="font-mono font-bold text-gray-700">{weight} kg</span>
                </div>
                <div className="bg-white hover:bg-emerald-50/50 border border-gray-100 p-2.5 rounded-xl shadow-xs col-span-1 transition-all hover:border-emerald-200">
                  <div className="flex justify-center text-emerald-500 mb-1">
                    <Zap size={15} className="fill-emerald-100 animate-pulse" />
                  </div>
                  <span className="text-gray-400 block mb-0.5 text-[10px] md:text-[11px]">特性 (点击解释)</span>
                  <div className="mt-0.5 space-y-1">
                    {(rawAbilities && rawAbilities.length ? rawAbilities : [{ slug: 'unknown', isHidden: false }] as { slug: string; isHidden: boolean }[]).map((ab) => (
                      <button
                        key={ab.slug}
                        onClick={() => handleAbilityClick(ab.slug === 'unknown' ? undefined : ab.slug)}
                        className="block w-full text-left font-sans font-bold text-gray-700 hover:text-emerald-600 truncate text-xs md:text-sm cursor-pointer transition-colors"
                        title={ABILITY_ZH[ab.slug] || ab.slug}
                      >
                        {ABILITY_ZH[ab.slug] || ab.slug}
                        {ab.isHidden && <span className="text-[9px] text-purple-500 ml-1 font-normal">隐藏</span>}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Official Pokedex Direct Link */}
              {!isCustom && (
                <div className="mt-4 bg-gradient-to-r from-rose-50 to-orange-50/80 border border-rose-100 p-3.5 rounded-2xl shadow-xs flex items-center justify-between gap-3 text-left">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-black text-rose-700 flex items-center gap-1">
                      <Sparkles size={12} className="text-rose-500 animate-pulse" />
                      <span>官方图鉴直通车</span>
                    </h4>
                    <p className="text-[10px] text-rose-600/95 leading-tight">
                      已自动同步全国图鉴 #{String(id).padStart(4, '0')}，可前往「宝可梦中国官方图鉴」查看精美3D渲染图、游戏正作技能池与官方相克判定。
                    </p>
                  </div>
                  <a
                    href={`https://www.pokemon.cn/play/pokedex/${String(id).padStart(4, '0')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 px-3 py-2 bg-rose-600 hover:bg-rose-700 active:scale-95 text-white text-[10px] font-black rounded-xl transition-all shadow-xs flex items-center gap-1 cursor-pointer"
                  >
                    <span>去官网</span>
                    <span className="text-[9px]">→</span>
                  </a>
                </div>
              )}

              {/* Team Builder Action Button */}
              <div className="mt-4 border-t border-gray-100 pt-4">
                {team.some(p => p.id === id) ? (
                  <button
                    onClick={() => onRemoveFromTeam(id)}
                    className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    从我的战队中移出 (Remove from Team)
                  </button>
                ) : (
                  <button
                    onClick={() => onAddToTeam(pokemon)}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white border border-indigo-700 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
                  >
                    编入我的神奇宝贝战队 (Add to Team)
                  </button>
                )}
              </div>
            </section>

            {/* Base Stats Section */}
            <section className="mb-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex justify-between">
                <span>种族值 (Base Stats)</span>
                <span className="font-mono font-bold text-indigo-600">总和: {totalStats}</span>
              </h3>

              <div className="space-y-2.5">
                {statLabels.map((stat) => (
                  <div key={stat.key} className="flex items-center text-xs">
                    <span className="w-20 font-medium text-gray-500">{stat.label}</span>
                    <span className="w-8 font-mono font-bold text-right text-gray-700 pr-2">{stat.value}</span>
                    <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${getPercentage(stat.value)}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className={`h-full rounded-full ${stat.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Type Effectiveness Grid */}
            <section className="mb-6 border-t border-gray-100 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">属性相性防御分析 (Defensive Matchup)</h3>
              <div className="space-y-2">
                {/* Weaknesses (Takes 2x or 4x damage) */}
                {(weak.length > 0 || doubleWeak.length > 0) && (
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {doubleWeak.map(type => (
                      <span key={type} className={`px-2 py-0.5 rounded text-[10px] font-bold border ${TYPE_STYLES[type]?.bg} ${TYPE_STYLES[type]?.text} ${TYPE_STYLES[type]?.border}`}>
                        {TYPE_MAP[type]} 4x
                      </span>
                    ))}
                    {weak.map(type => (
                      <span key={type} className={`px-2 py-0.5 rounded text-[10px] font-medium border ${TYPE_STYLES[type]?.bg} ${TYPE_STYLES[type]?.text} ${TYPE_STYLES[type]?.border}`}>
                        {TYPE_MAP[type]} 2x
                      </span>
                    ))}
                  </div>
                )}

                {/* Resistances (Takes 0.5x or 0.25x damage) */}
                {(resist.length > 0 || heavyResist.length > 0) && (
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {heavyResist.map(type => (
                      <span key={type} className={`px-2 py-0.5 rounded text-[10px] font-bold border ${TYPE_STYLES[type]?.bg} ${TYPE_STYLES[type]?.text} ${TYPE_STYLES[type]?.border}`}>
                        {TYPE_MAP[type]} 0.25x
                      </span>
                    ))}
                    {resist.map(type => (
                      <span key={type} className={`px-2 py-0.5 rounded text-[10px] font-medium border ${TYPE_STYLES[type]?.bg} ${TYPE_STYLES[type]?.text} ${TYPE_STYLES[type]?.border}`}>
                        {TYPE_MAP[type]} 0.5x
                      </span>
                    ))}
                  </div>
                )}

                {/* Immunities (Takes 0x damage) */}
                {immune.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {immune.map(type => (
                      <span key={type} className={`px-2 py-0.5 rounded text-[10px] font-medium border ${TYPE_STYLES[type]?.bg} ${TYPE_STYLES[type]?.text} ${TYPE_STYLES[type]?.border}`}>
                        {TYPE_MAP[type]} 0x
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Evolution Chain Section */}
            {evoPokemon.length > 1 && (
              <section className="border-t border-gray-100 pt-5 mt-auto">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">进化链 (Evolution Chain)</h3>
                <div className="flex items-center justify-center gap-4 bg-gray-50/50 p-3 rounded-2xl border border-gray-100/50">
                  {evoPokemon.map((evo, index) => {
                    const isCurrent = evo.id === id;
                    const evoImg = getPokemonImageUrl(evo.id, false, evo.isCustom);

                    return (
                      <React.Fragment key={evo.id}>
                        {index > 0 && <span className="text-gray-300 font-bold text-sm">→</span>}
                        <div
                          onClick={() => !isCurrent && onSelectPokemon(evo)}
                          className={`flex flex-col items-center p-1 rounded-xl transition-all ${
                            isCurrent
                              ? 'bg-white border border-gray-200 shadow-xs'
                              : 'cursor-pointer hover:bg-gray-100/80 active:scale-95'
                          }`}
                        >
                          <img
                            src={evoImg}
                            alt={evo.name}
                            referrerPolicy="no-referrer"
                            className={`h-12 w-12 object-contain filter drop-shadow-sm ${isCurrent ? 'scale-110' : 'opacity-70 hover:opacity-100'}`}
                          />
                          <span className={`text-[10px] mt-1 font-semibold ${isCurrent ? 'text-indigo-600' : 'text-gray-500'}`}>
                            {evo.name}
                          </span>
                        </div>
                      </React.Fragment>
                    );
                  })}
                </div>
              </section>
            )}
          </React.Fragment>
        )}

        {activeTab === 'moves' && (
          <div className="flex-1 flex flex-col pt-2 min-h-0">
            <MovesQuery pokemon={safeActivePokemon} />
          </div>
        )}

        {activeTab === 'ptcg' && (
          <PTCGCard pokemon={safeActivePokemon} isShiny={isShiny} />
        )}
      </div>
        </motion.div>
      </div>

      {/* Ability Explanation Modal Overlay */}
      <AnimatePresence>
        {selectedAbility && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-neutral-950 cursor-pointer"
              onClick={() => setSelectedAbility(null)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative z-10 w-full max-w-sm bg-white rounded-2xl shadow-xl border border-gray-100 p-5 overflow-hidden"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-2.5 mb-3">
                <h4 className="text-sm font-black text-gray-800 flex items-center gap-1.5">
                  <Zap size={15} className="text-emerald-500 fill-emerald-100 animate-pulse" />
                  <span>特性详细解释</span>
                </h4>
                <button
                  onClick={() => setSelectedAbility(null)}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="text-xs text-indigo-600 font-mono font-bold bg-indigo-50/50 py-1 px-2.5 rounded-lg border border-indigo-100/30 inline-block mb-3">
                {ABILITY_ZH[selectedAbility || ''] || selectedAbility}
                {selectedAbility ? <span className="text-[9px] text-gray-400 ml-1 font-normal">{selectedAbility}</span> : null}
              </div>

              {loadingExplanation ? (
                <div className="flex flex-col items-center justify-center py-6 gap-2">
                  <Loader2 className="w-6 h-6 text-emerald-500 animate-spin" />
                  <span className="text-[11px] text-gray-400 font-medium">正在检索大木博士研究所数据...</span>
                </div>
              ) : (
                <p className="text-xs text-gray-600 leading-relaxed bg-slate-50 border border-slate-100 rounded-xl p-3.5 whitespace-pre-line">
                  {abilityExplanation}
                </p>
              )}

              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => setSelectedAbility(null)}
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-black rounded-lg transition-all shadow-sm cursor-pointer"
                >
                  我知道了 (Close)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AnimatePresence>
  );
};
