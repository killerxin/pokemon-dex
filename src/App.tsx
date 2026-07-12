/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Swords, Trophy, ArrowRightLeft, BookOpen, AlertCircle, RefreshCw, Compass, Sun, Moon } from 'lucide-react';
import { APP_VERSION } from './data/version';
import { Pokemon } from './types/pokemon';
import { POKEMON_LIST, TYPE_MAP, TYPE_STYLES } from './data/pokemon';
import { isGigantamax } from './data/gigantamax';
import { PokemonCard } from './components/PokemonCard';
import { PokemonDetail } from './components/PokemonDetail';
import { TeamBuilder } from './components/TeamBuilder';
import { StatCompare } from './components/StatCompare';
import { WhoIsThatPokemon } from './components/WhoIsThatPokemon';
import { OakLab } from './components/OakLab';
import { PokemonCenterMap } from './components/PokemonCenterMap';

type TabType = 'pokedex' | 'compare' | 'team' | 'trivia' | 'oak' | 'map';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('pokedex');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('pokedex_dark_mode') === 'true';
  });

  const [isShinyMode, setIsShinyMode] = useState<boolean>(() => {
    return localStorage.getItem('pokedex_shiny_mode') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('pokedex_dark_mode', String(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('pokedex_shiny_mode', String(isShinyMode));
  }, [isShinyMode]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>('id-asc');
  const [selectedGeneration, setSelectedGeneration] = useState<number | 'all'>('all');
  const [filterMegaOnly, setFilterMegaOnly] = useState(false);
  const [filterGigantamaxOnly, setFilterGigantamaxOnly] = useState(false);
  const [filterRegionalOnly, setFilterRegionalOnly] = useState(false);
  
  // Custom generated Pokemons (Saved locally)
  const [customPokemons, setCustomPokemons] = useState<Pokemon[]>(() => {
    const saved = localStorage.getItem('pokedex_custom_pokemons');
    if (saved) {
      try {
        const parsed: Pokemon[] = JSON.parse(saved);
        const unique: Pokemon[] = [];
        const seen = new Set<number>();
        for (const p of parsed) {
          if (!seen.has(p.id)) {
            seen.add(p.id);
            unique.push(p);
          }
        }
        return unique;
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Battle Team members (Saved locally)
  const [team, setTeam] = useState<Pokemon[]>(() => {
    const saved = localStorage.getItem('pokedex_team');
    if (saved) {
      try {
        const parsed: Pokemon[] = JSON.parse(saved);
        const unique: Pokemon[] = [];
        const seen = new Set<number>();
        for (const p of parsed) {
          if (!seen.has(p.id)) {
            seen.add(p.id);
            unique.push(p);
          }
        }
        return unique;
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Active Detail Sheet Modal
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [initialFormSlug, setInitialFormSlug] = useState<string | undefined>(undefined);

  // Lazy Pagination to prevent heavy DOM rendering and Framer Motion layout crash on mobile devices
  const [visibleCount, setVisibleCount] = useState<number>(36);
  const observerRef = useRef<HTMLDivElement | null>(null);

  // Warning Toasts
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync states to local storage
  useEffect(() => {
    localStorage.setItem('pokedex_custom_pokemons', JSON.stringify(customPokemons));
  }, [customPokemons]);

  useEffect(() => {
    localStorage.setItem('pokedex_team', JSON.stringify(team));
  }, [team]);

  // Reset pagination when filter states change
  useEffect(() => {
    setVisibleCount(36);
  }, [searchQuery, selectedTypes, selectedGeneration, filterMegaOnly, filterGigantamaxOnly, filterRegionalOnly, sortBy]);

  // Combine default list and custom ones
  const combinedList = (() => {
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

  // Filter & Sort Pokemon List
  const filteredPokemons = combinedList.filter((poke) => {
    // 1. Search Query Match
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === '' ||
      poke.name.toLowerCase().includes(query) ||
      poke.nameEn.toLowerCase().includes(query) ||
      String(poke.id).includes(query);

    // 2. Type Filter Match (Matches ALL selected types)
    const matchesTypes =
      selectedTypes.length === 0 ||
      selectedTypes.every((t) => poke.types.includes(t));

    // 3. Generation Filter Match
    const matchesGeneration =
      selectedGeneration === 'all' ||
      poke.generation === selectedGeneration;

    // 4. Mega Filter Match
    const matchesMega = !filterMegaOnly || (!!poke.megaEvolutions && poke.megaEvolutions.length > 0);

    const matchesGigantamax = !filterGigantamaxOnly || isGigantamax(poke.id);

    const matchesRegional = !filterRegionalOnly || !!(poke.megaEvolutions && poke.megaEvolutions.length > 0) || !!(poke.forms && poke.forms.length > 0);

    return matchesSearch && matchesTypes && matchesGeneration && matchesMega && matchesGigantamax && matchesRegional;
  });

  // Apply Sorting
  const sortedPokemons = [...filteredPokemons].sort((a, b) => {
    if (sortBy === 'id-asc') return a.id - b.id;
    if (sortBy === 'id-desc') return b.id - a.id;
    
    if (sortBy === 'name-asc') {
      return a.name.localeCompare(b.name, 'zh-Hans-CN');
    }

    const statTotalA = (Object.values(a.stats) as number[]).reduce((s, c) => s + c, 0);
    const statTotalB = (Object.values(b.stats) as number[]).reduce((s, c) => s + c, 0);
    if (sortBy === 'stat-total-desc') return statTotalB - statTotalA;

    if (sortBy === 'speed-desc') return b.stats.speed - a.stats.speed;
    if (sortBy === 'attack-desc') return b.stats.attack - a.stats.attack;

    return a.id - b.id;
  });

  // Infinite Scroll Trigger via IntersectionObserver
  useEffect(() => {
    if (visibleCount >= sortedPokemons.length) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisibleCount((prev) => Math.min(prev + 36, sortedPokemons.length));
      }
    }, {
      rootMargin: '250px', // Load next batch early before user hits the bottom
    });

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [visibleCount, sortedPokemons.length]);

  // Roster Actions
  const handleAddToTeam = (poke: Pokemon) => {
    if (team.some((p) => p.id === poke.id)) {
      showToast('该神奇宝贝已经存在于你的战队中啦！');
      return;
    }
    if (team.length >= 6) {
      showToast('战队名额已满（上限6只），请先移除一些成员。');
      return;
    }
    setTeam((prev) => [...prev, poke]);
    showToast(`成功将 ${poke.name} 编入战队！`);
  };

  const handleRemoveFromTeam = (pokeId: number) => {
    setTeam((prev) => prev.filter((p) => p.id !== pokeId));
    const target = combinedList.find((p) => p.id === pokeId);
    if (target) {
      showToast(`已将 ${target.name} 从战队中解散。`);
    }
  };

  const handleClearTeam = () => {
    setTeam([]);
    showToast('已解散全体战队成员。');
  };

  const handleAddCustomPokemon = (newPoke: Pokemon) => {
    setCustomPokemons((prev) => {
      const filtered = prev.filter((p) => p.id !== newPoke.id);
      return [newPoke, ...filtered];
    });
  };

  // Helper: Trigger warnings
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  // Toggle Type Selection for filters
  const handleToggleTypeFilter = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedTypes([]);
    setSortBy('id-asc');
    setSelectedGeneration('all');
    setFilterMegaOnly(false);
    setFilterGigantamaxOnly(false);
    setFilterRegionalOnly(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Decorative top red gradient cap (reminiscent of PokeBall red cap) */}
      <div className="h-2 bg-gradient-to-r from-red-500 via-red-600 to-red-500" />

      {/* Main Container */}
      <div className="max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex-1 flex flex-col">
        
        {/* App Header */}
        <header className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4 pb-2">
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('pokedex')}>
              {/* Custom PokeBall Vector Icon */}
              <div className="h-12 w-12 rounded-full border-4 shadow-md relative overflow-hidden flex flex-col justify-between items-center pokeball-base">
                <div className="h-1/2 w-full pokeball-top border-b-2" />
                <div className="absolute h-4.5 w-4.5 rounded-full border-3 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pokeball-center" />
                <div className="absolute h-[3px] w-full top-1/2 -translate-y-1/2 pokeball-line" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-wider bg-gradient-to-r from-slate-800 to-indigo-900 bg-clip-text text-transparent">
                  添の宝可梦图鉴
                </h1>
                <span className="font-mono text-[10px] uppercase font-bold text-gray-400 tracking-[0.2em] block mt-0.5">
                  TIMOTHY'S POKÉDEX LAB
                </span>
              </div>
            </div>

            {/* Reading/Shiny Mode Switchers - Mobile */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setIsShinyMode(!isShinyMode)}
                className={`p-2.5 border shadow-xs rounded-xl transition-all cursor-pointer flex items-center justify-center hover:scale-105 active:scale-95 ${
                  isShinyMode
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-sm shadow-amber-400/15'
                    : 'bg-white text-gray-500 border-gray-100/80 hover:text-amber-500'
                }`}
                title={isShinyMode ? '切换回常规形态' : '切换全局闪光宝可梦'}
              >
                <Sparkles size={15} className={isShinyMode ? 'text-slate-950 animate-pulse' : ''} />
              </button>

              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2.5 bg-white border border-gray-100/80 shadow-xs rounded-xl text-gray-500 hover:text-indigo-600 transition-all cursor-pointer flex items-center justify-center hover:scale-105 active:scale-95"
                title={isDarkMode ? '切换为浅色阅读模式' : '切换为深色阅读模式'}
              >
                {isDarkMode ? <Sun size={15} className="text-amber-500" /> : <Moon size={15} className="text-indigo-600" />}
              </button>
            </div>
          </div>

          {/* Navigation Controls & Reading Mode Switcher */}
          <div className="flex flex-wrap items-center gap-3 justify-center md:justify-end w-full md:w-auto">
            <nav className="flex flex-wrap gap-1.5 p-1 bg-white border border-gray-100/80 shadow-xs rounded-2xl w-full md:w-auto justify-center md:justify-start">
              {[
                { id: 'pokedex', label: '图鉴探索', icon: BookOpen },
                { id: 'compare', label: '双星对比', icon: ArrowRightLeft },
                { id: 'team', label: '战术阵容', icon: Swords, count: team.length },
                { id: 'trivia', label: '剪影猜猜', icon: Trophy },
                { id: 'map', label: '圣地打卡', icon: Compass },
                { id: 'oak', label: '大木实验室', icon: Sparkles, highlight: true },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? tab.highlight 
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/15'
                          : 'bg-slate-800 text-white shadow-sm shadow-slate-800/10'
                        : tab.highlight
                          ? 'text-indigo-600 hover:bg-indigo-50/50'
                          : 'text-gray-500 hover:bg-slate-100/70 hover:text-gray-700'
                    }`}
                  >
                    <Icon size={14} className={isActive && tab.highlight ? 'animate-pulse' : ''} />
                    <span>{tab.label}</span>
                    {tab.count !== undefined && tab.count > 0 && (
                      <span className={`h-4.5 min-w-4.5 px-1 rounded-full text-[9px] font-bold flex items-center justify-center font-mono transition-colors ${
                        isActive ? 'bg-white text-slate-800' : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Shiny Mode Switcher - Desktop */}
            <button
              onClick={() => setIsShinyMode(!isShinyMode)}
              className={`hidden md:flex p-3 border shadow-xs rounded-2xl transition-all cursor-pointer items-center justify-center hover:scale-105 active:scale-95 shrink-0 ${
                isShinyMode
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md shadow-amber-400/15'
                  : 'bg-white text-gray-500 border-gray-100/80 hover:text-amber-500'
              }`}
              title={isShinyMode ? '一键切换回常规形态' : '一键切换全局闪光宝可梦'}
            >
              <Sparkles size={15} className={isShinyMode ? 'text-slate-950 animate-bounce' : ''} />
            </button>

            {/* Reading Mode Switcher - Desktop */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="hidden md:flex p-3 bg-white border border-gray-100/80 shadow-xs rounded-2xl text-gray-500 hover:text-indigo-600 transition-all cursor-pointer items-center justify-center hover:scale-105 active:scale-95 shrink-0"
              title={isDarkMode ? '切换为浅色阅读模式' : '切换为深色阅读模式'}
            >
              {isDarkMode ? <Sun size={15} className="text-amber-500" /> : <Moon size={15} className="text-indigo-600" />}
            </button>
          </div>
        </header>

        {/* Global Warning Toasts */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] max-w-sm w-full bg-slate-900 text-white border border-slate-800 rounded-2xl p-4 shadow-xl flex items-start gap-3"
            >
              <AlertCircle size={18} className="text-indigo-400 shrink-0 mt-0.5" />
              <div className="text-xs font-semibold leading-relaxed">{toastMessage}</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tab Contents */}
        <main className="flex-1 flex flex-col">
          <AnimatePresence mode="wait">
            {activeTab === 'pokedex' && (
              <motion.div
                key="pokedex"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Search, Filter, Sort Panel */}
                <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-xs space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    
                    {/* Search Field */}
                    <div className="md:col-span-6 relative">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="输入名字（如皮卡丘 / Pikachu）或编号来进行模糊查询..."
                        className="w-full text-xs border border-gray-100 bg-gray-50/50 rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-indigo-300 focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all font-normal"
                      />
                    </div>

                    {/* Sorting Select */}
                    <div className="md:col-span-4">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full text-xs border border-gray-100 bg-gray-50/50 rounded-2xl px-4 py-3 focus:outline-none focus:border-indigo-300 focus:bg-white transition-all cursor-pointer font-bold text-gray-600"
                      >
                        <option value="id-asc">按编号：从低到高 (#001 → #1025)</option>
                        <option value="id-desc">按编号：从高到低 (#1025 → #001)</option>
                        <option value="name-asc">按名称：字母排序 (A → Z)</option>
                        <option value="stat-total-desc">按种族值：从强到弱</option>
                        <option value="speed-desc">按敏捷速度：从快到慢</option>
                        <option value="attack-desc">按攻击强度：从高到低</option>
                      </select>
                    </div>

                    {/* Clear Filters */}
                    <div className="md:col-span-2">
                      <button
                        onClick={handleClearFilters}
                        className="w-full flex items-center justify-center gap-1.5 py-3 border border-dashed border-gray-200 text-gray-400 hover:text-indigo-600 hover:border-indigo-200 text-xs font-semibold rounded-2xl transition-all cursor-pointer hover:bg-indigo-50/10 active:scale-98"
                      >
                        <RefreshCw size={13} />
                        重置筛选
                      </button>
                    </div>

                  </div>

                  {/* Generation Filter Section */}
                  <div className="pt-2 border-t border-gray-100/70">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-2.5">按世代筛选（支持全部9个世代）：</span>
                    <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-1.5">
                      {[
                        { id: 'all', name: '全部世代', range: '1-1025' },
                        { id: 1, name: '一代 (关都)', range: '1-151' },
                        { id: 2, name: '二代 (城都)', range: '152-251' },
                        { id: 3, name: '三代 (丰缘)', range: '252-386' },
                        { id: 4, name: '四代 (神奥)', range: '387-493' },
                        { id: 5, name: '五代 (合众)', range: '494-649' },
                        { id: 6, name: '六代 (卡洛斯)', range: '650-721' },
                        { id: 7, name: '七代 (阿罗拉)', range: '722-809' },
                        { id: 8, name: '八代 (伽勒尔)', range: '810-898' },
                        { id: 9, name: '九代 (帕底亚)', range: '899-1025' }
                      ].map((gen) => {
                        const isSelected = selectedGeneration === gen.id;
                        return (
                          <button
                            key={gen.id}
                            onClick={() => setSelectedGeneration(selectedGeneration === gen.id ? 'all' : gen.id as any)}
                            className={`text-xs font-bold px-2 py-1.5 rounded-xl border transition-all cursor-pointer flex flex-col items-center gap-0.5 shadow-xs active:scale-95 ${
                              isSelected
                                ? 'bg-indigo-600 text-white border-indigo-600 scale-102 ring-2 ring-offset-1 ring-indigo-300'
                                : 'bg-white hover:bg-indigo-50/20 text-gray-500 border-gray-200'
                            }`}
                          >
                            <span className="whitespace-nowrap">{gen.name}</span>
                            <span className="text-[9px] opacity-75 font-mono font-medium">#{gen.range}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Type filter badges */}
                  <div className="pt-2 border-t border-gray-100/70">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-2.5">按属性筛选（可多选组合）：</span>
                    <div className="flex flex-wrap gap-1.5">
                      {Object.entries(TYPE_MAP).map(([engType, zhType]) => {
                        const isSelected = selectedTypes.includes(engType);
                        const style = TYPE_STYLES[engType] || TYPE_STYLES.Normal;
                        return (
                          <button
                            key={engType}
                            onClick={() => handleToggleTypeFilter(engType)}
                            className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-all cursor-pointer flex items-center gap-1 shadow-xs active:scale-95 ${
                              isSelected
                                ? `${style.bg} ${style.text} ${style.border} scale-102 font-extrabold ring-2 ring-offset-1 ring-slate-400 ${style.glow}`
                                : `${style.bg} ${style.border} opacity-60 hover:opacity-90 text-gray-700`
                            }`}
                          >
                            <span className={isSelected ? '' : `${style.text}`}>{zhType}</span>
                            <span className={`font-mono text-[9px] font-semibold ${isSelected ? '' : `${style.text}`}`}>
                              {engType}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Special Toggles & Official Pokedex Link */}
                  <div className="pt-2.5 border-t border-gray-100/70 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">特殊形态：</span>
                      <button
                        onClick={() => setFilterMegaOnly(!filterMegaOnly)}
                        className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 shadow-xs active:scale-95 ${
                          filterMegaOnly
                            ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white border-amber-400 font-extrabold ring-2 ring-offset-1 ring-orange-300'
                            : 'bg-white hover:bg-amber-50/10 text-amber-600 border-amber-200'
                        }`}
                      >
                        <Sparkles size={13} className={filterMegaOnly ? 'animate-pulse' : ''} />
                        <span>仅显示可超级进化 (MEGA) 宝可梦</span>
                      </button>

                      <button
                        onClick={() => setFilterGigantamaxOnly(!filterGigantamaxOnly)}
                        className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 shadow-xs active:scale-95 ${
                          filterGigantamaxOnly
                            ? 'bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-white border-fuchsia-400 font-extrabold ring-2 ring-offset-1 ring-purple-300'
                            : 'bg-white hover:bg-fuchsia-50/10 text-fuchsia-600 border-fuchsia-200'
                        }`}
                      >
                        <Sparkles size={13} className={filterGigantamaxOnly ? 'animate-pulse' : ''} />
                        <span>仅显示可超极巨化 (Gigantamax) 宝可梦</span>
                      </button>

                      <button
                        onClick={() => setFilterRegionalOnly(!filterRegionalOnly)}
                        className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 shadow-xs active:scale-95 ${
                          filterRegionalOnly
                            ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white border-emerald-400 font-extrabold ring-2 ring-offset-1 ring-teal-300'
                            : 'bg-white hover:bg-emerald-50/10 text-emerald-600 border-emerald-200'
                        }`}
                      >
                        <Compass size={13} className={filterRegionalOnly ? 'animate-pulse' : ''} />
                        <span>仅显示有特殊形态（地区/MEGA/G-MAX）的宝可梦</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Pokémons Grid List */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                  <AnimatePresence mode="popLayout">
                    {sortedPokemons.slice(0, visibleCount).map((poke) => (
                      <PokemonCard
                        key={`${poke.isCustom ? 'custom' : 'standard'}-${poke.id}`}
                        pokemon={poke}
                        onClick={() => setSelectedPokemon(poke)}
                        isShinyMode={isShinyMode}
                      />
                    ))}
                  </AnimatePresence>
                </div>

                {/* Infinite Scroll Trigger Anchor & Manual Fallback Button */}
                {visibleCount < sortedPokemons.length && (
                  <div className="mt-8 flex flex-col items-center justify-center gap-3">
                    {/* IntersectionObserver active loading visual */}
                    <div ref={observerRef} className="py-2 flex items-center gap-2 text-xs text-gray-400 font-medium">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-indigo-500 border-t-transparent" />
                      <span>正在往下翻页加载更多...</span>
                    </div>
                    {/* Manual button fallback in case scrolling doesn't fire observer */}
                    <button
                      onClick={() => setVisibleCount((prev) => Math.min(prev + 48, sortedPokemons.length))}
                      className="px-5 py-2 text-xs font-bold text-gray-600 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 border border-gray-200 dark:border-slate-700 rounded-xl cursor-pointer active:scale-95 transition-all shadow-xs"
                    >
                      点击手动加载更多宝可梦 (已显示 {visibleCount} / {sortedPokemons.length})
                    </button>
                  </div>
                )}

                {/* Empty Grid Placeholder */}
                {sortedPokemons.length === 0 && (
                  <div className="text-center py-20 bg-white border border-gray-100 rounded-3xl p-6">
                    <AlertCircle className="mx-auto text-gray-300 mb-3" size={40} />
                    <p className="text-gray-500 font-bold text-sm">抱歉，图鉴中没有检索到该属性或该名称的宝可梦。</p>
                    <p className="text-gray-300 text-xs mt-1">您可以尝试清空输入、或者前往“大木实验室”由AI亲自动手创造它！</p>
                  </div>
                )}
              </motion.div>
            )}



            {activeTab === 'compare' && (
              <motion.div
                key="compare"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <StatCompare onSelectPokemon={(p) => setSelectedPokemon(p)} isShinyMode={isShinyMode} />
              </motion.div>
            )}

            {activeTab === 'team' && (
              <motion.div
                key="team"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <TeamBuilder
                  team={team}
                  onRemoveFromTeam={handleRemoveFromTeam}
                  onClearTeam={handleClearTeam}
                  isShinyMode={isShinyMode}
                />
              </motion.div>
            )}

            {activeTab === 'trivia' && (
              <motion.div
                key="trivia"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <WhoIsThatPokemon />
              </motion.div>
            )}

            {activeTab === 'oak' && (
              <motion.div
                key="oak"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <OakLab
                  onAddCustomPokemon={handleAddCustomPokemon}
                  customPokemons={customPokemons}
                />
              </motion.div>
            )}

            {activeTab === 'map' && (
              <motion.div
                key="map"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <PokemonCenterMap team={team} isShinyMode={isShinyMode} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Main Footer */}
      <footer className="mt-12 border-t border-gray-100 py-6 text-center text-[11px] text-gray-400 font-medium">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-3">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 w-full">
            <p>© 2026 神奇宝贝学术研究图鉴联盟. 大木研究所技术支持.</p>
            <p className="font-mono text-gray-300">v{APP_VERSION} | POKEAPI POWERED</p>
          </div>
          <p className="text-[9px] text-gray-300 max-w-2xl leading-relaxed">
            免责声明：本网站为宝可梦爱好者非官方作品，仅供学习和研究使用。所有宝可梦相关素材（包括但不限于名称、图像、数据）的版权归©任天堂、GAME FREAK、宝可梦公司所有。本网站不承担任何商业用途，如有侵权请联系删除。
          </p>
        </div>
      </footer>

      {/* Drawer Detail Modal Overlay */}
      {selectedPokemon && (
        <PokemonDetail
          key={selectedPokemon.id}
          pokemon={selectedPokemon}
          team={team}
          onAddToTeam={handleAddToTeam}
          onRemoveFromTeam={handleRemoveFromTeam}
          onClose={() => { setSelectedPokemon(null); setInitialFormSlug(undefined); }}
          onSelectPokemon={(p, formSlug) => { setSelectedPokemon(p); setInitialFormSlug(formSlug || undefined); }}
          initialFormSlug={initialFormSlug}
        />
      )}
    </div>
  );
}
