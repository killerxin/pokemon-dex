/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useRef, useState } from 'react';
import { AlertTriangle, Check, ChevronDown, Plus, ShieldCheck, Swords, Trash2, X } from 'lucide-react';
import type { Pokemon } from '../types/pokemon';
import type { BattleForm } from '../data/dex';
import { TYPE_MAP } from '../data/pokemon';
import { analyzeTeam } from '../data/team';
import { Art, TypeChip, tint } from './PokemonCard';
import type { TeamMember } from '../utils/collections';
import './TeamBuilder.css';

interface TeamBuilderProps {
  team: TeamMember[];
  onRemoveFromTeam: (pokemonId: number) => void;
  onClearTeam: () => void;
  open: (p: Pokemon, form?: BattleForm) => void;
  isShinyMode: boolean;
  pixel: boolean;
}

export function TeamBuilder({
  team,
  onRemoveFromTeam,
  onClearTeam,
  isShinyMode,
  pixel,
  open,
}: TeamBuilderProps) {
  const { members, averages, defense, shared, coverage } = analyzeTeam(team);
  const [selected, choose] = useState('');
  const breakdown = useRef<HTMLElement>(null);
  const inspect = (type: string) => {
    choose(type);
    breakdown.current?.scrollIntoView({ block: 'nearest' });
  };
  const attack =
    defense.find((d) => d.type === selected) ?? shared[0] ?? defense.find((d) => d.weak) ?? defense[0];
  const hasForms = members.some((item) => item.variant);
  const weakNames = members.filter((_, i) => attack.values[i] > 1).map((m) => m.name);
  const coverNames = members.filter((_, i) => attack.values[i] < 1).map((m) => m.name);
  return (
    <div id="team-builder-panel">
      <section className="panel team-roster">
        <div className="team-heading">
          <h2>
            <Swords size={20} />
            我的队伍 <small>{team.length} / 6</small>
          </h2>
          {team.length > 0 && (
            <button
              className="link"
              onClick={() => {
                if (window.confirm('确定清空队伍吗？')) onClearTeam();
              }}
            >
              <Trash2 size={15} />
              清空队伍
            </button>
          )}
        </div>
        {team.length === 0 ? (
          <p className="team-caption">
            <b>还没有队员</b>　打开图鉴详情，选择形态后点击“加入队伍”。
          </p>
        ) : (
          <p className="team-caption">点击队员查看详情或更换形态。同一种宝可梦占一个位置。</p>
        )}
        <div className="team-slots">
          {Array.from({ length: 6 }, (_, index) => {
            const member = members[index];
            if (!member)
              return (
                <a
                  key={'empty-' + index}
                  href="#dex"
                  className="team-empty"
                  aria-label={'选择第' + (index + 1) + '位队员'}
                >
                  <Plus size={20} />
                  <span>选择队员</span>
                </a>
              );
            const { p, variant, types, name } = member;
            return (
              <div className="team-member" key={p.id} style={tint(types[0])}>
                <button
                  className="team-open"
                  title={name}
                  aria-label={'查看队员' + name}
                  onClick={() => open(p, variant)}
                >
                  <Art p={p} form={variant} shiny={isShinyMode} pixel={pixel} priority />
                  <strong>{name}</strong>
                  <span className="chip-row">
                    {types.map((t) => (
                      <TypeChip key={t} type={t} />
                    ))}
                  </span>
                </button>
                <button
                  className="icon team-remove"
                  aria-label={'移除' + name}
                  title="移出队伍"
                  onClick={() => onRemoveFromTeam(p.id)}
                >
                  <X size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </section>
      {members.length > 0 && (
        <>
          <div className="team-summary">
            <section className="panel">
              <h3>平均种族值</h3>
              <div className="team-averages">
                {averages.map(({ key, name, value }) => (
                  <div key={key}>
                    <span>{name}</span>
                    <i aria-hidden="true">
                      <span style={{ width: Math.min((value / 255) * 100, 100) + '%' }} />
                    </i>
                    <b>{value}</b>
                  </div>
                ))}
              </div>
            </section>
            <section className="panel">
              <h3>
                <AlertTriangle size={17} />
                共同弱点
              </h3>
              <p className="team-caption">至少两位队员会受到额外伤害</p>
              <div className="team-summary-types">
                {shared.length === 0 ? (
                  <p>当前没有共同弱点。</p>
                ) : (
                  shared.map(({ type, weak }) => (
                    <button
                      key={type}
                      onClick={() => inspect(type)}
                      aria-pressed={type === attack.type}
                      aria-label={'分析' + TYPE_MAP[type] + '属性弱点'}
                    >
                      <TypeChip type={type} />
                      {weak} 只
                    </button>
                  ))
                )}
              </div>
            </section>
            <section className="panel">
              <h3>
                <ShieldCheck size={18} />
                共同抗性
              </h3>
              <p className="team-caption">至少两位队员能抵抗或免疫</p>
              <div className="team-summary-types">
                {coverage.length === 0 ? (
                  <p>当前没有共同抗性。</p>
                ) : (
                  coverage.map(({ type, resist, immune }) => (
                    <button
                      key={type}
                      onClick={() => inspect(type)}
                      aria-pressed={type === attack.type}
                      aria-label={'分析' + TYPE_MAP[type] + '属性抗性'}
                    >
                      <TypeChip type={type} />
                      {resist + immune} 只
                    </button>
                  ))
                )}
              </div>
            </section>
          </div>
          <section className="panel team-matchups" aria-label="队伍防守分析" ref={breakdown}>
            <div className="team-heading">
              <h3>防守分析</h3>
              <label className="team-picker">
                攻击属性
                <select aria-label="攻击属性" value={attack.type} onChange={(e) => choose(e.target.value)}>
                  {defense.map(({ type }) => (
                    <option key={type} value={type}>
                      {TYPE_MAP[type]}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} />
              </label>
            </div>
            <div className="team-multipliers">
              {members.map(({ name, key }, i) => {
                const value = attack.values[i];
                return (
                  <div key={key} data-level={value > 1 ? 'weak' : value < 1 ? 'resist' : 'normal'}>
                    <span>{name}</span>
                    <b>{value === 0 ? '免疫' : '×' + value}</b>
                  </div>
                );
              })}
            </div>
            <p className="team-tip" role="status">
              <Check size={16} />
              <span>
                {weakNames.length
                  ? weakNames.join('、') + '怕' + TYPE_MAP[attack.type] + '属性招式。'
                  : '队员均不弱' + TYPE_MAP[attack.type] + '属性。'}
                {coverNames.length
                  ? '可由' + coverNames.join('、') + '抵抗或免疫。'
                  : weakNames.length
                    ? '队中没有能抵抗或免疫该属性的成员。'
                    : ''}
              </span>
            </p>
            <p className="team-caption">
              仅按防守属性计算，不计特性、道具和场地影响。
              {hasForms ? '使用所选形态的种族值，不计临时 HP 加成及对战规则限制。' : ''}
            </p>
          </section>
        </>
      )}
    </div>
  );
}
