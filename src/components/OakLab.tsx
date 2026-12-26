/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, AlertTriangle, Check, BookOpen, Brain } from 'lucide-react';
import { ChatMessage, Pokemon } from '../types/pokemon';
import { TYPE_MAP, TYPE_STYLES, POKEMON_LIST, getTypeWeaknesses, total } from '../data/pokemon';
import { isCustomPokemon } from '../utils/collections';
import { getPokemonImageUrl } from '../utils/pokemonImage';
import { PokemonFusionImage } from './PokemonFusionImage';

interface OakLabProps {
  onAddCustomPokemon: (pokemon: Pokemon) => void;
  customPokemons: Pokemon[];
}

export const OakLab: React.FC<OakLabProps> = ({ onAddCustomPokemon, customPokemons }) => {
  const [connected,setConnected]=useState(false);
  useEffect(()=>{let live=true;fetch('/api/health').then(r=>r.json()).then(d=>{if(live)setConnected(!!d.hasGeminiKey)}).catch(()=>{});return()=>{live=false}},[]);
  // Chat States
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'oak',
      text: '欢迎来到大木实验室！输入宝可梦名称，可以查询属性、种族值和防守弱点。',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  // Fakemon States
  const [fakemonConcept, setFakemonConcept] = useState('');
  const [fakemonLoading, setFakemonLoading] = useState(false);
  const [fakemonError, setFakemonError] = useState<string | null>(null);
  const [createdFakemon, setCreatedFakemon] = useState<Pokemon | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [imageGenerating, setImageGenerating] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);

  // Fusion States
  const [activeRightTab, setActiveRightTab] = useState<'create' | 'fuse'>('create');
  const [parentA, setParentA] = useState<Pokemon | null>(null);
  const [parentB, setParentB] = useState<Pokemon | null>(null);
  const [selectingSlot, setSelectingSlot] = useState<'A' | 'B' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [fusionLoading, setFusionLoading] = useState(false);
  const [fusionError, setFusionError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    const box=messagesEndRef.current?.parentElement;if(box)box.scrollTop=box.scrollHeight;
  }, [messages]);

  // Pre-set question templates
  const chatPresets = !connected ? ['皮卡丘的弱点','喷火龙的种族值','伊布的属性'] : [
    '妙蛙花、喷火龙和水箭龟，新手怎么选？',
    '推荐一个在石英大会通关的强力万能阵容',
    '超梦和梦幻相比，哪个在实战中潜力更大？',
    '属性克制表是什么？有哪些免疫关系？',
  ];

  // Send message to Professor Oak AI
  const handleSendMessage = async (text: string) => {
    if (!text.trim() || chatLoading) return;

    setChatError(null);
    const userMsgId = 'user-' + Date.now();
    const newUserMessage: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInputText('');
    setChatLoading(true);

    if(!connected){
      const q=text.toLowerCase().trim();
      const found=POKEMON_LIST.filter(p=>q.includes(p.name)||q.includes(p.nameEn.toLowerCase())||Number(q)===p.id).sort((a,b)=>b.name.length-a.name.length)[0];
      let reply='本地查询支持宝可梦名称或编号，例如「喷火龙」和「025」。';
      if(found){
        const weak=Object.entries(getTypeWeaknesses(found.types)).filter(([,v])=>v>1).map(([k,v])=>TYPE_MAP[k]+' ×'+v);
        reply=found.name+'（'+found.types.map(t=>TYPE_MAP[t]).join(' / ')+'），种族值合计 '+total(found)+'。第一特性为'+found.ability+'。'+(weak.length?'按属性计算，弱点有'+weak.join('、')+'。':'没有单纯由属性产生的弱点。');
      }
      setMessages(prev=>[...prev,{id:'local-'+Date.now(),sender:'oak',timestamp:newUserMessage.timestamp,text:reply}]);
      setChatLoading(false);return;
    }
    // Placeholder for stream response
    const oakMsgId = 'oak-' + Date.now();
    const newOakPlaceholder: ChatMessage = {
      id: oakMsgId,
      sender: 'oak',
      text: '让老夫查阅一下图鉴，稍等片刻……',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isGenerating: true,
    };

    setMessages((prev) => [...prev, newOakPlaceholder]);

    try {
      // Gather non-system messages history (limit to last 6 to avoid payload limits)
      const nonSystemMessages = messages.filter((m) => m.id !== 'welcome');
      const apiHistory = nonSystemMessages.slice(-6).map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const res = await fetch('/api/oak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: apiHistory }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || '通信异常');
      }

      const data = await res.json();
      setMessages((prev) =>
        prev.map((m) => (m.id === oakMsgId ? { ...m, text: data.reply, isGenerating: false } : m))
      );
    } catch (err: any) {
      console.error(err);
      setChatError(err.message || '大木博士的研究所网络出错了，请稍后再试。');
      setMessages((prev) =>
        prev.map((m) =>
          m.id === oakMsgId
            ? { ...m, text: '哎呀，信号好像不太好，我的电话电脑故障了，你可以检查一下环境密钥。', isGenerating: false }
            : m
        )
      );
    } finally {
      setChatLoading(false);
    }
  };

  // Generate original Fakemon using AI
  const handleGenerateFakemon = async () => {
    if (!fakemonConcept.trim() || fakemonLoading) return;

    setFakemonError(null);
    setCreatedFakemon(null);
    setSavedSuccess(false);
    setFakemonLoading(true);

    try {
      const res = await fetch('/api/fakemon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: fakemonConcept }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || '宝可梦生成失败');
      }

      const pokemonData = await res.json();
      if (!isCustomPokemon(pokemonData)) throw new Error('返回的宝可梦资料不完整，请重新生成。');
      setCreatedFakemon(pokemonData);
    } catch (err: any) {
      console.error(err);
      setFakemonError(err.message || '创物仓运转异常，无法合成该神奇宝贝。请检查GEMINI_API_KEY配置。');
    } finally {
      setFakemonLoading(false);
    }
  };

  // Perform Pokemon Fusion using backend API
  const handleFusePokemons = async () => {
    if (!parentA || !parentB || fusionLoading) return;

    setFusionError(null);
    setCreatedFakemon(null);
    setSavedSuccess(false);
    setFusionLoading(true);

    try {
      const res = await fetch('/api/pokemon-fuse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pokemonA: parentA, pokemonB: parentB }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || '融合失败');
      }

      const pokemonData = await res.json();
      if (!isCustomPokemon(pokemonData)) throw new Error('返回的宝可梦资料不完整，请重新生成。');
      setCreatedFakemon(pokemonData);
    } catch (err: any) {
      console.error(err);
      setFusionError(err.message || '融合仓能量超载，无法合成本次神奇宝贝。请检查GEMINI_API_KEY配置。');
    } finally {
      setFusionLoading(false);
    }
  };

  // Save generated Fakemon to custom Pokédex list
  const handleSaveFakemon = () => {
    if (!createdFakemon) return;
    onAddCustomPokemon(createdFakemon);
    setSavedSuccess(true);
  };

  // Generate high-resolution image for custom Pokémon
  const handleGeneratePokemonImage = async () => {
    if (!createdFakemon || imageGenerating) return;

    setImageError(null);
    setImageGenerating(true);

    try {
      const res = await fetch('/api/pokemon-generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pokemon: createdFakemon }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || '原画生成失败');
      }

      const data = await res.json();
      if (data.imageUrl) {
        setCreatedFakemon((prev) => {
          if (!prev || prev.id !== createdFakemon.id) return prev;
          return {
            ...prev,
            imageUrl: data.imageUrl,
          };
        });
        // Reset savedSuccess so they can save the updated Pokémon with the new generated image!
        setSavedSuccess(false);
      } else {
        throw new Error('未返回图片URL');
      }
    } catch (err: any) {
      console.error(err);
      setImageError(err.message || '原画熔铸炉运转失败，请检查密钥或重试。');
    } finally {
      setImageGenerating(false);
    }
  };

  const formatText = (text: string) => {
    // Basic newline and bolding formatter
    return text.split('\n').map((paragraph, index) => {
      // Replace **text** with strong
      const parts = paragraph.split(/\*\*(.*?)\*\*/g);
      return (
        <p key={index} className="mb-2 last:mb-0 leading-relaxed font-normal">
          {parts.map((part, idx) => (idx % 2 === 1 ? <strong key={idx} className="font-bold text-gray-900">{part}</strong> : part))}
        </p>
      );
    });
  };

  return (
    <div id="oak" className="grid grid-cols-1 lg:grid-cols-12 gap-6">{!connected&&<p className="notice lg:col-span-12">当前可用本地资料查询。AI 对话、原创设计和融合功能需要在服务端配置 Gemini 密钥。</p>}
      {/* Left Column: Professor Oak AI Lab Chat */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 p-6 shadow-sm flex flex-col h-[650px]">
        {/* Lab Header */}
        <div className="border-b border-gray-50 pb-4 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Brain size={18} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm">大木博士咨询室</h3>
              <span className="text-emerald-500 flex items-center gap-1 text-[10px] font-semibold mt-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                {connected?'AI 已连接':'本地图鉴查询'}
              </span>
            </div>
          </div>
        </div>

        {/* Chat presets */}
        {messages.length === 1 && (
          <div className="mb-4">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-2">试试这些问题</span>
            <div className="flex flex-col gap-2">
              {chatPresets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(preset)}
                  className="w-full text-left text-xs bg-slate-50 hover:bg-indigo-50/50 hover:text-indigo-600 border border-gray-100 hover:border-indigo-100 rounded-xl px-4 py-2.5 font-medium transition-all duration-200 cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Messages Log */}
        <div className="flex-1 overflow-y-auto pr-1 mb-4 space-y-4">
          {messages.map((msg) => {
            const isOak = msg.sender === 'oak';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${isOak ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
              >
                {/* Profile bubble */}
                <div className={`h-8 w-8 rounded-full border shrink-0 flex items-center justify-center text-xs font-bold ${
                  isOak 
                    ? 'bg-amber-100 text-amber-800 border-amber-200' 
                    : 'bg-indigo-100 text-indigo-800 border-indigo-200'
                }`}>
                  {isOak ? '木' : '训'}
                </div>

                {/* Message bubble */}
                <div className={`p-4 rounded-2xl text-xs leading-relaxed border shadow-xs ${
                  isOak 
                    ? 'bg-slate-50 border-gray-100 text-gray-700' 
                    : 'bg-indigo-600 border-indigo-700 text-white'
                }`}>
                  {isOak ? (
                    <div className="prose prose-sm font-sans">{formatText(msg.text)}</div>
                  ) : (
                    <p className="font-normal">{msg.text}</p>
                  )}
                  <span className={`text-[9px] mt-1.5 block text-right font-mono ${
                    isOak ? 'text-gray-400' : 'text-white/70'
                  }`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}
          {chatError && (
            <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-xs text-red-600 flex items-center gap-2">
              <AlertTriangle size={14} className="shrink-0" />
              <span>{chatError}</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputText);
          }}
          className="flex items-center gap-2 border border-gray-100 bg-gray-50/50 rounded-2xl p-1.5"
        >
          <input
            type="text"
            aria-label="咨询内容" value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={chatLoading}
            placeholder={connected?"向大木博士提问":"输入名称或编号"}
            className="flex-1 text-xs border-0 bg-transparent py-2.5 px-3 focus:outline-none focus:ring-0 text-gray-800 placeholder-gray-400 font-normal"
          />
          <button
            type="submit"
            aria-label="发送问题" disabled={chatLoading || !inputText.trim()}
            className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white disabled:bg-gray-200 disabled:text-gray-400 disabled:scale-100 transition-all cursor-pointer shadow-sm"
          >
            <Send size={14} />
          </button>
        </form>
      </div>

      {/* Right Column: AI Fakemon & Fusion Customizer */}
      <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-100 p-6 shadow-sm flex flex-col justify-between min-h-[600px] lg:h-[650px] overflow-y-auto relative">
        <div>
          {/* Header */}
          <div className="border-b border-gray-50 pb-4 mb-4 flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-full bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
              <Sparkles size={18} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm">AI 宝可梦实验室工坊</h3>
              <p className="text-gray-400 text-[10px] mt-0.5 font-semibold">输入你的创意脑洞或融合基因，大木博士帮你具象化！</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-gray-100 mb-4 text-center">
            <button
              onClick={() => {
                setActiveRightTab('create');
                setCreatedFakemon(null);
                setSavedSuccess(false);
              }}
              className={`flex-1 pb-2.5 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                activeRightTab === 'create'
                  ? 'border-purple-600 text-purple-600 font-extrabold'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              AI 基因创造 (Fakemon)
            </button>
            <button
              onClick={() => {
                setActiveRightTab('fuse');
                setCreatedFakemon(null);
                setSavedSuccess(false);
              }}
              className={`flex-1 pb-2.5 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                activeRightTab === 'fuse'
                  ? 'border-indigo-600 text-indigo-600 font-extrabold'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              神奇双神融合 (Fusion)
            </button>
          </div>

          {/* Active Tab Panels */}
          <div className="space-y-4 mb-4">
            {activeRightTab === 'create' ? (
              <>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">创意概念描述 (Prompt Concept)</label>
                  <textarea
                    aria-label="原创设计" value={fakemonConcept}
                    onChange={(e) => setFakemonConcept(e.target.value)}
                    disabled={fakemonLoading}
                    placeholder="例如：“一只火焰斑纹、黑夜中飞行、冷傲如刺客般的雷电属性飞狼，擅长风雷绞杀。”"
                    className="w-full text-xs border border-gray-200 rounded-2xl px-4 py-3 bg-white h-24 hover:border-indigo-200 transition-colors focus:ring-2 focus:ring-indigo-100 focus:outline-none resize-none leading-relaxed text-gray-700 font-normal"
                  />
                </div>

                <button
                  onClick={handleGenerateFakemon}
                  disabled={!connected || fakemonLoading || !fakemonConcept.trim()}
                  className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:scale-98 text-white disabled:from-gray-200 disabled:to-gray-200 disabled:text-gray-400 disabled:scale-100 font-semibold rounded-2xl shadow-md shadow-indigo-600/10 transition-all cursor-pointer flex items-center justify-center gap-2 text-xs border-b border-indigo-700"
                >
                  <Sparkles size={14} className={fakemonLoading ? 'animate-spin' : ''} />
                  {fakemonLoading ? '生命力注入并融合成型中...' : '启动 AI 科技，具象化你的宝可梦！'}
                </button>

                {fakemonError && (
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-3.5 text-xs text-red-600 flex items-start gap-2 leading-relaxed">
                    <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                    <span>{fakemonError}</span>
                  </div>
                )}
              </>
            ) : (
              <>
                {/* Fusion Chamber Panel */}
                <div className="grid grid-cols-2 gap-3.5">
                  {/* Slot A */}
                  <div
                    onClick={() => setSelectingSlot('A')}
                    className={`h-32 rounded-2xl border-2 border-dashed cursor-pointer flex flex-col items-center justify-center p-3 transition-all relative ${
                      parentA
                        ? 'border-indigo-300 bg-indigo-50/10 hover:border-indigo-500'
                        : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50/50'
                    }`}
                  >
                    {parentA ? (
                      <>
                        <div className="h-14 w-14 bg-white border border-indigo-100 rounded-xl flex items-center justify-center p-1 shadow-xs mb-1.5">
                          {parentA.imageUrl ? (
                            <img
                              src={parentA.imageUrl}
                              alt={parentA.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-contain filter drop-shadow-sm"
                            />
                          ) : parentA.isFusion && parentA.fusionParents ? (
                            <PokemonFusionImage
                              idA={parentA.fusionParents.idA}
                              idB={parentA.fusionParents.idB}
                              isCustomA={parentA.fusionParents.isCustomA}
                              isCustomB={parentA.fusionParents.isCustomB}
                              imageUrlA={parentA.fusionParents.imageUrlA}
                              imageUrlB={parentA.fusionParents.imageUrlB}
                              size="sm"
                            />
                          ) : (
                            <img
                              src={getPokemonImageUrl(parentA.id, false, parentA.isCustom)}
                              alt={parentA.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-contain filter drop-shadow-sm"
                            />
                          )}
                        </div>
                        <span className="text-xs font-bold text-gray-700 leading-none truncate w-full text-center">
                          {parentA.name}
                        </span>
                        <span className="text-[9px] text-gray-400 font-medium mt-0.5">
                          宝可梦 A (母本)
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="h-10 w-10 rounded-full bg-slate-50 border border-dashed border-gray-200 flex items-center justify-center text-gray-400 mb-1.5 font-bold">
                          +
                        </div>
                        <span className="text-xs font-bold text-gray-400">选择母本 A</span>
                      </>
                    )}
                  </div>

                  {/* Slot B */}
                  <div
                    onClick={() => setSelectingSlot('B')}
                    className={`h-32 rounded-2xl border-2 border-dashed cursor-pointer flex flex-col items-center justify-center p-3 transition-all relative ${
                      parentB
                        ? 'border-indigo-300 bg-indigo-50/10 hover:border-indigo-500'
                        : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50/50'
                    }`}
                  >
                    {parentB ? (
                      <>
                        <div className="h-14 w-14 bg-white border border-indigo-100 rounded-xl flex items-center justify-center p-1 shadow-xs mb-1.5">
                          {parentB.imageUrl ? (
                            <img
                              src={parentB.imageUrl}
                              alt={parentB.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-contain filter drop-shadow-sm"
                            />
                          ) : parentB.isFusion && parentB.fusionParents ? (
                            <PokemonFusionImage
                              idA={parentB.fusionParents.idA}
                              idB={parentB.fusionParents.idB}
                              isCustomA={parentB.fusionParents.isCustomA}
                              isCustomB={parentB.fusionParents.isCustomB}
                              imageUrlA={parentB.fusionParents.imageUrlA}
                              imageUrlB={parentB.fusionParents.imageUrlB}
                              size="sm"
                            />
                          ) : (
                            <img
                              src={getPokemonImageUrl(parentB.id, false, parentB.isCustom)}
                              alt={parentB.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-contain filter drop-shadow-sm"
                            />
                          )}
                        </div>
                        <span className="text-xs font-bold text-gray-700 leading-none truncate w-full text-center">
                          {parentB.name}
                        </span>
                        <span className="text-[9px] text-gray-400 font-medium mt-0.5">
                          宝可梦 B (父本)
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="h-10 w-10 rounded-full bg-slate-50 border border-dashed border-gray-200 flex items-center justify-center text-gray-400 mb-1.5 font-bold">
                          +
                        </div>
                        <span className="text-xs font-bold text-gray-400">选择父本 B</span>
                      </>
                    )}
                  </div>
                </div>

                <button
                  onClick={handleFusePokemons}
                  disabled={!connected || fusionLoading || !parentA || !parentB}
                  className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:scale-98 text-white disabled:from-gray-200 disabled:to-gray-200 disabled:text-gray-400 disabled:scale-100 font-semibold rounded-2xl shadow-md shadow-indigo-600/10 transition-all cursor-pointer flex items-center justify-center gap-2 text-xs border-b border-indigo-700"
                >
                  <Sparkles size={14} className={fusionLoading ? 'animate-spin' : ''} />
                  {fusionLoading ? '双神交织，基因熔铸中...' : '启动大木研究所，进行神奇融合！'}
                </button>

                {fusionError && (
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-3.5 text-xs text-red-600 flex items-start gap-2 leading-relaxed">
                    <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                    <span>{fusionError}</span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Modal Overlay for selecting Pokemon */}
        <AnimatePresence>
          {selectingSlot && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute inset-0 bg-white z-40 flex flex-col p-5 rounded-3xl"
            >
              <div className="flex justify-between items-center mb-4 border-b border-gray-50 pb-2.5">
                <h4 className="font-extrabold text-xs text-gray-800 uppercase tracking-wider">
                  选择融合母本 宝可梦{selectingSlot}
                </h4>
                <button
                  onClick={() => {
                    setSelectingSlot(null);
                    setSearchQuery('');
                  }}
                  className="text-gray-400 hover:text-gray-600 text-xs font-bold cursor-pointer bg-slate-50 border border-gray-100 px-3 py-1 rounded-xl transition-colors"
                >
                  取消
                </button>
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="检索宝可梦" placeholder="输入中文或英文名"
                className="w-full text-xs border border-gray-100 bg-gray-50/50 rounded-xl px-3.5 py-2.5 mb-4 focus:ring-2 focus:ring-indigo-100 focus:outline-none placeholder-gray-400 font-normal"
                autoFocus
              />

              <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
                {[...POKEMON_LIST, ...customPokemons]
                  .filter((p) => {
                    const q = searchQuery.toLowerCase().trim();
                    if (!q) return true;
                    return (
                      p.name.toLowerCase().includes(q) ||
                      p.nameEn.toLowerCase().includes(q) ||
                      p.id.toString() === q
                    );
                  })
                  .map((p) => (
                    <div
                      key={`${p.id}-${p.isCustom ? 'custom' : 'standard'}`}
                      onClick={() => {
                        if (selectingSlot === 'A') setParentA(p);
                        else if (selectingSlot === 'B') setParentB(p);
                        setSelectingSlot(null);
                        setSearchQuery('');
                      }}
                      className="flex items-center justify-between p-2 rounded-xl border border-gray-50 hover:border-indigo-100 hover:bg-indigo-50/15 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 bg-slate-50/50 border border-gray-100 rounded-lg flex items-center justify-center p-0.5 shrink-0">
                          {p.imageUrl ? (
                            <img
                              src={p.imageUrl}
                              alt={p.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-contain filter drop-shadow-xs"
                            />
                          ) : p.isFusion && p.fusionParents ? (
                            <PokemonFusionImage
                              idA={p.fusionParents.idA}
                              idB={p.fusionParents.idB}
                              isCustomA={p.fusionParents.isCustomA}
                              isCustomB={p.fusionParents.isCustomB}
                              imageUrlA={p.fusionParents.imageUrlA}
                              imageUrlB={p.fusionParents.imageUrlB}
                              size="sm"
                            />
                          ) : (
                            <img
                              loading="lazy" src={getPokemonImageUrl(p.id, false, p.isCustom)}
                              alt={p.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-contain filter drop-shadow-xs"
                            />
                          )}
                        </div>
                        <div className="truncate">
                          <h5 className="font-bold text-[11px] text-gray-700 leading-tight truncate">
                            {p.name}
                          </h5>
                          <p className="font-mono text-[9px] text-gray-400 truncate leading-none">
                            {p.nameEn}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-0.5 shrink-0">
                        {p.types.map((t) => (
                          <span
                            key={t}
                            className={`text-[8px] px-1.5 py-0.5 rounded font-medium ${TYPE_STYLES[t]?.bg || 'bg-slate-100'} ${TYPE_STYLES[t]?.text || 'text-slate-600'} ${TYPE_STYLES[t]?.border || 'border-slate-200'}`}
                          >
                            {TYPE_MAP[t] || t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Generated Pokemon Presentation Card */}
        <div className="flex-1 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {createdFakemon ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="border border-purple-200 bg-purple-50/20 rounded-3xl p-5 shadow-sm relative overflow-hidden"
              >
                {/* Decorative glowing background */}
                <div className="absolute -right-20 -bottom-20 h-44 w-44 rounded-full bg-purple-400/10 blur-2xl" />

                {/* Card Title */}
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-[10px] font-extrabold text-purple-600 bg-purple-50 border border-purple-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    AI 神奇物种合成成功
                  </span>
                  <div className="flex gap-1">
                    {createdFakemon.types.map((type) => (
                      <span
                        key={type}
                        className={`text-[9px] font-semibold px-2 py-0.5 rounded border ${TYPE_STYLES[type]?.bg} ${TYPE_STYLES[type]?.text} ${TYPE_STYLES[type]?.border}`}
                      >
                        {TYPE_MAP[type] || type}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Large Pokémon Artwork Frame */}
                <div className="relative w-48 h-48 md:w-56 md:h-56 mx-auto bg-white border-2 border-purple-100/60 rounded-3xl flex flex-col items-center justify-center p-3.5 shadow-sm overflow-hidden mb-4 group">
                  {imageGenerating ? (
                    <div className="text-center p-4 flex flex-col items-center justify-center h-full">
                      <div className="relative h-12 w-12 mb-3">
                        <div className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500 animate-spin" />
                        <div className="absolute inset-1 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                          <Sparkles size={16} className="animate-pulse" />
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-purple-600 block animate-pulse">
                        🧬 正在注入能量，绘制画卷...
                      </span>
                    </div>
                  ) : createdFakemon.imageUrl ? (
                    <motion.img
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      src={createdFakemon.imageUrl}
                      alt={createdFakemon.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain filter drop-shadow-md z-10 rounded-2xl"
                    />
                  ) : createdFakemon.isFusion && createdFakemon.fusionParents ? (
                    <PokemonFusionImage
                      idA={createdFakemon.fusionParents.idA}
                      idB={createdFakemon.fusionParents.idB}
                      isCustomA={createdFakemon.fusionParents.isCustomA}
                      isCustomB={createdFakemon.fusionParents.isCustomB}
                      imageUrlA={createdFakemon.fusionParents.imageUrlA}
                      imageUrlB={createdFakemon.fusionParents.imageUrlB}
                      size="xl"
                    />
                  ) : (
                    <img
                      src="https://img.icons8.com/color/180/egg-pokemon.png"
                      alt="Egg Pokemon"
                      className="h-28 w-28 object-contain filter drop-shadow-sm"
                    />
                  )}
                </div>

                {/* Name and dimensions */}
                <div className="text-center mb-4">
                  <h4 className="text-lg md:text-xl font-extrabold text-gray-800 tracking-tight">{createdFakemon.name}</h4>
                  <p className="font-mono text-xs text-gray-400 font-medium">{createdFakemon.nameEn}</p>
                  <p className="text-[10px] text-gray-500 font-normal mt-1">
                    身长: {createdFakemon.height} m | 体重: {createdFakemon.weight} kg
                  </p>
                </div>

                {/* AI Image Generation Button */}
                {!createdFakemon.imageUrl && (
                  <div className="mb-4 text-center">
                    <button
                      onClick={handleGeneratePokemonImage}
                      disabled={imageGenerating}
                      className="inline-flex items-center gap-1.5 px-4.5 py-2 text-xs font-bold text-white bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 rounded-full shadow-md shadow-purple-500/10 active:scale-95 transition-all cursor-pointer disabled:from-gray-200 disabled:to-gray-200 disabled:text-gray-400 disabled:scale-100"
                    >
                      <Sparkles size={12} className={imageGenerating ? 'animate-spin' : ''} />
                      {imageGenerating ? '原画生成中...' : '✨ 生成 AI 高清原画形象'}
                    </button>
                    {imageError && (
                      <div className="mt-3 text-left p-3.5 rounded-2xl bg-amber-50/50 border border-amber-200/60 text-amber-900/90 text-[11px] leading-relaxed">
                        <div className="flex gap-1.5 items-start mb-1 font-semibold text-amber-900">
                          <AlertTriangle size={13} className="shrink-0 mt-0.5 text-amber-600" />
                          <span>AI原画绘制限制提示</span>
                        </div>
                        <p>{imageError}</p>
                        <p className="mt-1.5 text-indigo-700 font-medium">💡 贴心提示：双拼预览图同样精美！点击下方按钮，即可直接将当前的双拼设计图完美保存到您的个人图鉴中！</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Lore description */}
                <div className="bg-white/90 border border-purple-100/50 rounded-2xl p-3.5 text-xs text-gray-600 leading-relaxed mb-4 font-normal">
                  <p className="mb-2"><strong className="text-purple-700">专属特性：</strong>{createdFakemon.ability}</p>
                  <p><strong className="text-purple-700">图鉴档案：</strong>{createdFakemon.description}</p>
                </div>

                {/* Stats overview */}
                <div className="grid grid-cols-6 gap-1.5 text-center text-[10px] mb-5">
                  {[
                    { label: 'HP', val: createdFakemon.stats.hp, bg: 'bg-emerald-50 text-emerald-700' },
                    { label: '攻击', val: createdFakemon.stats.attack, bg: 'bg-rose-50 text-rose-700' },
                    { label: '防御', val: createdFakemon.stats.defense, bg: 'bg-amber-50 text-amber-700' },
                    { label: '特攻', val: createdFakemon.stats.spAtk, bg: 'bg-indigo-50 text-indigo-700' },
                    { label: '特防', val: createdFakemon.stats.spDef, bg: 'bg-blue-50 text-blue-700' },
                    { label: '速度', val: createdFakemon.stats.speed, bg: 'bg-pink-50 text-pink-700' },
                  ].map((stat, idx) => (
                    <div key={idx} className={`${stat.bg} p-1.5 rounded-xl border border-black/5`}>
                      <span className="block font-medium text-[8px] opacity-75">{stat.label}</span>
                      <span className="font-mono font-bold text-xs mt-0.5 block">{stat.val}</span>
                    </div>
                  ))}
                </div>

                {/* Save button */}
                <button
                  onClick={handleSaveFakemon}
                  disabled={savedSuccess}
                  className={`w-full py-2.5 rounded-2xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer ${
                    savedSuccess
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white border border-indigo-700 active:scale-95'
                  }`}
                >
                  {savedSuccess ? <Check size={14} /> : <BookOpen size={14} />}
                  {savedSuccess ? '已成功收录至图鉴数据库！' : '收录至我的宝可梦图鉴 (Add to Dex)'}
                </button>
              </motion.div>
            ) : fakemonLoading ? (
              <div className="text-center py-8">
                <div className="relative h-16 w-16 mx-auto mb-4">
                  {/* Glowing orbital spinner */}
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-400 animate-spin" />
                  <div className="absolute inset-1.5 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Sparkles className="animate-pulse" size={20} />
                  </div>
                </div>
                <p className="text-gray-500 font-bold text-xs">
                  {fusionLoading ? '大木博士的基因重组炉正在全力熔炼...' : '大木博士的基因重组炉正在全力熔炼...'}
                </p>
                <p className="text-gray-400 text-[10px] mt-1">
                  {fusionLoading 
                    ? 'Gemini AI 正在交织父母基因链、调配种族值并谱写传记...' 
                    : 'Gemini AI 正在构建属性相性、调配种族值并谱写传记 lore...'}
                </p>
              </div>
            ) : (
              <div className="text-center py-10 bg-slate-50/50 border border-dashed border-gray-100 rounded-3xl h-full flex flex-col justify-center">
                <Sparkles className="mx-auto text-gray-300 mb-2" size={32} />
                <p className="text-gray-400 text-xs">尚无创造成功的神奇宝贝。</p>
                <p className="text-gray-300 text-[10px] mt-1">在上面描述框中写出你的奇思妙想，点击创造！</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
