/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { getPokemonImageUrl } from '../utils/pokemonImage';

interface PokemonFusionImageProps {
  idA: number;
  idB: number;
  isCustomA?: boolean;
  isCustomB?: boolean;
  imageUrlA?: string | null;
  imageUrlB?: string | null;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isShiny?: boolean;
}

export const PokemonFusionImage: React.FC<PokemonFusionImageProps> = ({
  idA,
  idB,
  isCustomA = false,
  isCustomB = false,
  imageUrlA,
  imageUrlB,
  className = '',
  size = 'md',
  isShiny = false,
}) => {
  const urlA = imageUrlA || getPokemonImageUrl(idA, isShiny, isCustomA);
  const urlB = imageUrlB || getPokemonImageUrl(idB, isShiny, isCustomB);

  // Set sizing classes
  const sizeClasses = {
    sm: 'h-16 w-16',
    md: 'h-28 w-28',
    lg: 'h-36 w-36',
    xl: 'h-48 w-48',
  }[size];

  return (
    <div className={`relative ${sizeClasses} overflow-hidden rounded-full border border-indigo-100 bg-gradient-to-br from-indigo-50/35 via-slate-50/50 to-purple-50/35 p-1 flex items-center justify-center shadow-inner group ${className}`}>
      {/* Decorative background energy rings */}
      <div className="absolute inset-0 rounded-full border border-indigo-400/10 animate-pulse group-hover:scale-105 transition-transform duration-300" />
      <div className="absolute inset-1 border border-dashed border-purple-400/20 rounded-full animate-spin" style={{ animationDuration: '40s' }} />

      {/* Split visual of parents */}
      <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center">
        {/* Left half - Parent A */}
        <div 
          className="absolute inset-0 z-10 select-none pointer-events-none transition-transform duration-500 group-hover:-translate-x-1"
          style={{
            clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0% 100%)',
          }}
        >
          <img
            src={urlA}
            alt="Parent A"
            referrerPolicy="no-referrer"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-contain p-2.5 filter drop-shadow-[2px_4px_5px_rgba(0,0,0,0.15)]"
          />
        </div>

        {/* Right half - Parent B */}
        <div 
          className="absolute inset-0 z-10 select-none pointer-events-none transition-transform duration-500 group-hover:translate-x-1"
          style={{
            clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)',
          }}
        >
          <img
            src={urlB}
            alt="Parent B"
            referrerPolicy="no-referrer"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-contain p-2.5 filter drop-shadow-[-2px_4px_5px_rgba(0,0,0,0.15)]"
          />
        </div>

        {/* Center Neon Fusion Line */}
        <div className="absolute top-0 bottom-0 left-[calc(50%-1px)] w-[2px] bg-gradient-to-b from-indigo-400 via-purple-500 to-pink-400 z-20 shadow-[0_0_8px_rgba(139,92,246,0.8)] animate-pulse" />
      </div>
    </div>
  );
};
