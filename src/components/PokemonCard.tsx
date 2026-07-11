/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Pokemon } from '../types/pokemon';
import { TYPE_MAP, TYPE_STYLES } from '../data/pokemon';
import { getPokemonImageUrl } from '../utils/pokemonImage';
import { PokemonFusionImage } from './PokemonFusionImage';

interface PokemonCardProps {
  pokemon: Pokemon;
  onClick: () => void;
  isShinyMode?: boolean;
}

export const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, onClick, isShinyMode = false }) => {
  const { id, name, nameEn, types, isCustom } = pokemon;

  // Format ID: e.g., 1 -> #001
  const formattedId = isCustom ? 'Fakemon' : `#${String(id).padStart(3, '0')}`;

  // Primary style based on first type
  const primaryType = types[0] || 'Normal';
  const style = TYPE_STYLES[primaryType] || TYPE_STYLES.Normal;

  // Image source: custom generated ones will have a generic template, standard ones use official artwork
  const imageUrl = pokemon.imageUrl || getPokemonImageUrl(id, isShinyMode, isCustom);

  return (
    <motion.div
      id={`pokemon-card-${id}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl border bg-white p-4 shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer ${style.border}`}
    >
      {/* Decorative type glow background */}
      <div className={`absolute -right-10 -bottom-10 h-32 w-32 rounded-full opacity-10 blur-xl ${style.bg}`} />

      {/* Card Header: ID & custom indicator */}
      <div className="flex justify-between items-center mb-3">
        <span className="font-mono text-[11px] font-black text-slate-900 dark:text-slate-400 bg-transparent dark:bg-slate-900/50 px-0 dark:px-2 py-0.5 rounded-full border border-transparent dark:border-slate-800/50">
          {formattedId}
        </span>
        <div className="flex gap-1">
          {isCustom && (
            <span className="text-[10px] bg-indigo-100 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 px-2 py-0.5 rounded-full font-medium border border-indigo-200 dark:border-indigo-900/50">
              AI 创造
            </span>
          )}
          {pokemon.megaEvolutions && pokemon.megaEvolutions.length > 0 && (
            <span className="text-[10px] bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white px-2 py-0.5 rounded-full font-extrabold shadow-sm animate-pulse">
              {pokemon.id === 718 ? '多形态' : 'MEGA'}
            </span>
          )}
        </div>
      </div>

      {/* Pokémon Image */}
      <div className="h-32 w-32 mx-auto flex items-center justify-center p-2 mb-4 relative group">
        {/* Subtle circular ambient glow matching the Pokémon's type */}
        <div className={`absolute inset-2 rounded-full opacity-10 blur-xl ${style.bg} transition-all duration-300 group-hover:opacity-20 group-hover:scale-110`} />

        {pokemon.isFusion && pokemon.fusionParents && !pokemon.imageUrl ? (
          <PokemonFusionImage
            idA={pokemon.fusionParents.idA}
            idB={pokemon.fusionParents.idB}
            isCustomA={pokemon.fusionParents.isCustomA}
            isCustomB={pokemon.fusionParents.isCustomB}
            imageUrlA={pokemon.fusionParents.imageUrlA}
            imageUrlB={pokemon.fusionParents.imageUrlB}
            size="md"
          />
        ) : (
          <motion.img
            src={imageUrl}
            alt={name}
            referrerPolicy="no-referrer"
            loading="eager"
            fetchPriority="high"
            className={`h-full w-full object-contain filter drop-shadow-md z-10 ${
              imageUrl.endsWith('.jpg') ? 'mix-blend-multiply dark:mix-blend-normal dark:bg-white/10 dark:p-1 dark:rounded-lg' : ''
            }`}
            whileHover={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.5 }}
          />
        )}
      </div>

      {/* Names */}
      <div className="text-center mb-3">
        <h3 className="font-sans font-bold text-gray-800 text-base leading-tight">
          {name}
        </h3>
        <p className="font-mono text-[11px] text-gray-400 font-medium">
          {nameEn}
        </p>
      </div>

      {/* Type Badges */}
      <div className="flex justify-center gap-1.5 mt-auto">
        {types.map((type) => {
          const typeStyle = TYPE_STYLES[type] || TYPE_STYLES.Normal;
          const translatedType = TYPE_MAP[type] || type;
          return (
            <span
              key={type}
              className={`text-[11px] font-medium px-2.5 py-0.5 rounded-md border shadow-xs transition-all ${typeStyle.bg} ${typeStyle.text} ${typeStyle.border} ${typeStyle.glow}`}
            >
              {translatedType}
            </span>
          );
        })}
      </div>
    </motion.div>
  );
};
