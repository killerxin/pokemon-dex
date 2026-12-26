/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, AlertTriangle, ShieldCheck, Swords, HelpCircle } from 'lucide-react';
import { Pokemon, PokemonStats } from '../types/pokemon';
import { TYPE_MAP, TYPE_STYLES, getTypeWeaknesses } from '../data/pokemon';
import { getPokemonImageUrl } from '../utils/pokemonImage';

interface TeamBuilderProps {
  team: Pokemon[];
  onRemoveFromTeam: (pokemonId: number) => void;
  onClearTeam: () => void;
  isShinyMode?: boolean;
}

export const TeamBuilder: React.FC<TeamBuilderProps> = ({ team, onRemoveFromTeam, onClearTeam, isShinyMode = false }) => {
  // 1. Calculate Average Stats
  const emptyStats: PokemonStats = { hp: 0, attack: 0, defense: 0, spAtk: 0, spDef: 0, speed: 0 };
  const teamAverageStats = team.length > 0 
    ? team.reduce((acc, p) => {
        acc.hp += p.stats.hp;
        acc.attack += p.stats.attack;
        acc.defense += p.stats.defense;
        acc.spAtk += p.stats.spAtk;
        acc.spDef += p.stats.spDef;
        acc.speed += p.stats.speed;
        return acc;
      }, { ...emptyStats })
    : { ...emptyStats };

  if (team.length > 0) {
    Object.keys(teamAverageStats).forEach((key) => {
      const k = key as keyof PokemonStats;
      teamAverageStats[k] = Math.round(teamAverageStats[k] / team.length);
    });
  }

  // 2. Combined Type Defense Analysis
  // For each of the 17 types, count how many team members are weak (> 1) or resistant (< 1)
  const allTypes = Object.keys(TYPE_MAP);
  const typeWeaknessCounts: { [type: string]: number } = {};
  const typeResistanceCounts: { [type: string]: number } = {};

  allTypes.forEach(t => {
    typeWeaknessCounts[t] = 0;
    typeResistanceCounts[t] = 0;
  });

  team.forEach(p => {
    const pWeaknesses = getTypeWeaknesses(p.types);
    Object.entries(pWeaknesses).forEach(([type, multiplier]) => {
      if (multiplier > 1) {
        typeWeaknessCounts[type] = (typeWeaknessCounts[type] || 0) + 1;
      } else if (multiplier < 1) {
        typeResistanceCounts[type] = (typeResistanceCounts[type] || 0) + 1;
      }
    });
  });

  // Filter out types with significant vulnerability (e.g. 2 or more members are weak to it)
  const sharedVulnerabilities = Object.entries(typeWeaknessCounts)
    .filter(([_, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1]);

  // Filter out types with great coverage (e.g. 2 or more members resist it)
  const strongResistances = Object.entries(typeResistanceCounts)
    .filter(([_, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1]);

  // 3. Dynamic Tactical Advice
  const getTacticalTips = (): string[] => {
    const tips: string[] = [];
    if (team.length === 0) return ['请在图鉴中点击“加入队伍”来建立你的神奇宝贝战队！'];

    // Team size
    if (team.length < 6) {
      tips.push(`当前队伍规模为 ${team.length}/6，建议补充满员以应对多变的战斗环境。`);
    } else {
      tips.push('恭喜！你的阵容已组建完毕（6/6），让我们来看看它的战术底牌。');
    }

    // Speed analysis
    const avgSpeed = teamAverageStats.speed;
    if (avgSpeed > 90) {
      tips.push(`队伍平均速度极高（${avgSpeed}），在对决中大概率占据“先手制人”的速度优势！`);
    } else if (avgSpeed < 50) {
      tips.push(`队伍平均速度偏低（${avgSpeed}），实战中可能会频繁后手。建议考虑加入“雷伊布”、“快龙”等高敏捷宝可梦。`);
    }

    // Physical vs Special Offense
    const avgAtk = teamAverageStats.attack;
    const avgSAtk = teamAverageStats.spAtk;
    if (Math.abs(avgAtk - avgSAtk) < 10) {
      tips.push('物理攻击与特攻实力非常均衡，敌方很难通过单一的抗性盾牌来完全封锁你的进攻。');
    } else if (avgAtk > avgSAtk + 15) {
      tips.push('队伍显著偏向“物理输出型”，注意防范高物理防御（如大岩蛇、刺甲贝）的钢墙。');
    } else if (avgSAtk > avgAtk + 15) {
      tips.push('队伍显著偏向“特攻轰炸型”，遇到高特防盾牌（如吉利蛋、卡比兽）时可能需要物理破盾手段。');
    }

    // Overlapping weaknesses
    sharedVulnerabilities.slice(0, 2).forEach(([type, count]) => {
      const zhType = TYPE_MAP[type];
      tips.push(`警戒：队伍中有 ${count} 只宝可梦共同弱【${zhType}】属性。如果遭遇【${zhType}】系大招，可能会有灭队风险！建议加入免疫该属性或克制该属性的成员。`);
    });

    // Check key missing types
    const teamTypes = new Set(team.flatMap(p => p.types));
    const coreTypes = ['Water', 'Fire', 'Grass'];
    const missingCore = coreTypes.filter(t => !teamTypes.has(t));
    if (missingCore.length > 0) {
      const missingZh = missingCore.map(t => TYPE_MAP[t]).join('、');
      tips.push(`战术盲区：队伍中缺少【${missingZh}】系的经典属性，可能会在经典的“水火草”属性克制链中出现防守漏洞。`);
    }

    return tips;
  };

  const statConfig = [
    { label: '平均生命 HP', val: teamAverageStats.hp, color: 'bg-emerald-500' },
    { label: '平均攻击 ATK', val: teamAverageStats.attack, color: 'bg-rose-500' },
    { label: '平均防御 DEF', val: teamAverageStats.defense, color: 'bg-amber-500' },
    { label: '平均特攻 SATK', val: teamAverageStats.spAtk, color: 'bg-indigo-500' },
    { label: '平均特防 SDEF', val: teamAverageStats.spDef, color: 'bg-blue-500' },
    { label: '平均速度 SPE', val: teamAverageStats.speed, color: 'bg-pink-500' },
  ];

  return (
    <div id="team-builder-panel" className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-gray-50 pb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Swords className="text-indigo-600" size={22} />
            我的队伍 · {team.length} / 6
          </h2>
          <p className="text-gray-400 text-xs mt-1">最多加入 6 只宝可梦，按属性查看队伍的共同弱点和抗性。</p>
        </div>
        {team.length > 0 && (
          <button
            onClick={()=>{if(window.confirm('确定清空队伍吗？'))onClearTeam()}}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors cursor-pointer"
          >
            <Trash2 size={13} />
            清空队伍
          </button>
        )}
      </div>

      {/* Team Grid (6 Slots) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        {[...Array(6)].map((_, index) => {
          const member = team[index];
          return (
            <div key={index} className="relative h-32 rounded-2xl border-2 border-dashed border-gray-100 bg-gray-50/30 flex flex-col items-center justify-center p-2 text-center overflow-hidden group">
              <AnimatePresence mode="popLayout">
                {member ? (
                  <motion.div
                    key={`${member.id}-${index}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="w-full h-full flex flex-col justify-between items-center relative z-10"
                  >
                    {/* Delete button on hover */}
                    <button
                      aria-label={"移除"+member.name} onClick={() => onRemoveFromTeam(member.id)}
                      className="absolute -top-1 -right-1 p-1 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-md shadow-red-500/10 w-8 h-8 grid place-items-center transition-opacity duration-200 cursor-pointer z-20"
                    >
                      <Trash2 size={12} />
                    </button>

                    <img
                      src={member.imageUrl||getPokemonImageUrl(member.id, isShinyMode, member.isCustom)}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="h-16 w-16 object-contain filter drop-shadow-sm transition-transform duration-200 group-hover:scale-110"
                    />

                    <div>
                      <span className="text-[11px] font-bold text-gray-700 line-clamp-1 block">
                        {member.name}
                      </span>
                      {/* Member types mini badges */}
                      <div className="flex justify-center gap-1 mt-1">
                        {member.types.map(t => (
                          <span key={t} className={`text-[8px] font-semibold px-1 rounded-sm border ${TYPE_STYLES[t]?.bg} ${TYPE_STYLES[t]?.text} ${TYPE_STYLES[t]?.border}`}>
                            {TYPE_MAP[t]}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <a href="#dex" key={`empty-${index}`} className="text-center">
                    <div className="h-10 w-10 mx-auto rounded-full bg-gray-100 flex items-center justify-center border border-gray-100 mb-1.5 text-gray-400 font-bold font-mono text-sm shadow-inner">
                      {index + 1}
                    </div>
                    <span className="text-[10px] font-semibold text-gray-300">选择队员</span>
                  </a>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {team.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          {/* Column 1: Averages */}
          <div className="lg:col-span-4 bg-slate-50/50 rounded-2xl border border-gray-100 p-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span>队伍均值种族能力</span>
            </h3>
            <div className="space-y-3">
              {statConfig.map((stat) => (
                <div key={stat.label} className="text-xs">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-500 font-medium">{stat.label}</span>
                    <span className="font-mono font-bold text-gray-700">{stat.val}</span>
                  </div>
                  <div className="h-2 bg-gray-200/60 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${stat.color}`}
                      style={{ width: `${Math.min(100, (stat.val / 150) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Weakness Analysis */}
          <div className="lg:col-span-4 space-y-4">
            {/* Vulnerability Card */}
            <div className="bg-red-50/30 border border-red-100/50 rounded-2xl p-4">
              <h3 className="text-xs font-bold text-red-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <AlertTriangle size={14} className="text-red-500 animate-pulse" />
                <span>共同防守弱点 (Vulnerable)</span>
              </h3>
              {sharedVulnerabilities.length > 0 ? (
                <div className="flex flex-col gap-2">
                  {sharedVulnerabilities.map(([type, count]) => (
                    <div key={type} className="flex items-center justify-between text-xs bg-white border border-red-100/30 px-3 py-1.5 rounded-xl shadow-xs">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${TYPE_STYLES[type]?.bg} ${TYPE_STYLES[type]?.text} ${TYPE_STYLES[type]?.border}`}>
                        {TYPE_MAP[type]}
                      </span>
                      <span className="font-medium text-red-600 font-mono text-[11px] bg-red-50 px-2 py-0.5 rounded-full">
                        {count} 只宝可梦弱此属性
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-xs">很好！你的队伍目前没有形成明显的2只以上重叠弱点。</p>
              )}
            </div>

            {/* Resistance Card */}
            <div className="bg-emerald-50/30 border border-emerald-100/50 rounded-2xl p-4">
              <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-500" />
                <span>共同防守抗性 (Resistances)</span>
              </h3>
              {strongResistances.length > 0 ? (
                <div className="flex flex-col gap-2">
                  {strongResistances.map(([type, count]) => (
                    <div key={type} className="flex items-center justify-between text-xs bg-white border border-emerald-100/30 px-3 py-1.5 rounded-xl shadow-xs">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${TYPE_STYLES[type]?.bg} ${TYPE_STYLES[type]?.text} ${TYPE_STYLES[type]?.border}`}>
                        {TYPE_MAP[type]}
                      </span>
                      <span className="font-medium text-emerald-600 font-mono text-[11px] bg-emerald-50 px-2 py-0.5 rounded-full">
                        {count} 只宝可梦抗此属性
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-xs">没有共同的大比例抗性，可通过挑选不同属性盾牌进行互补。</p>
              )}
            </div>
          </div>

          {/* Column 3: Tactical Tips */}
          <div className="lg:col-span-4 bg-slate-50/50 rounded-2xl border border-gray-100 p-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <HelpCircle size={14} className="text-indigo-500" />
              <span>大木博士战术小贴士</span>
            </h3>
            <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
              {getTacticalTips().map((tip, idx) => (
                <div key={idx} className="bg-white border border-gray-100 p-3 rounded-xl shadow-xs text-xs text-gray-600 leading-relaxed font-normal">
                  {tip}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-10 bg-slate-50/50 border border-dashed border-gray-100 rounded-3xl">
          <HelpCircle className="mx-auto text-gray-300 mb-3" size={36} />
          <p className="text-gray-400 text-sm">还没有队员</p>
          <p className="text-gray-300 text-xs mt-1">从图鉴打开宝可梦详情，点击“加入队伍”。</p>
        </div>
      )}
    </div>
  );
};
