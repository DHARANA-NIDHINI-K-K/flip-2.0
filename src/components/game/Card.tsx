'use client';

import React from 'react';
import { CardType } from '../../types/game';

interface CardProps {
  card: CardType;
  onClick: () => void;
  index: number;
}

export const Card: React.FC<CardProps> = ({ card, onClick }) => {
  const showContent = card.isFlipped || card.isMatched;

  return (
    <div
      onClick={onClick}
      className="relative w-full aspect-square cursor-pointer select-none group"
      style={{ perspective: '1000px' }}
    >
      <div
        className={`w-full h-full relative transition-transform duration-500 transform-style-3d ${
          showContent ? 'rotate-y-180' : ''
        }`}
        style={{
          transformStyle: 'preserve-3d',
          transform: showContent ? 'rotateY(180deg)' : 'none',
        }}
      >
        {/* Card Face Down (Back) */}
        <div
          className={`absolute inset-0 rounded-2xl flex items-center justify-center bg-zinc-900 border-2 transition-all duration-300 ${
            card.isMatched
              ? 'border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
              : 'border-zinc-700 hover:border-[#00E5FF] hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] group-hover:scale-105'
          }`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="w-8 h-8 rounded-full border border-zinc-700 bg-zinc-800 flex items-center justify-center">
            <span className="text-sm font-semibold text-zinc-500 group-hover:text-[#00E5FF] group-hover:animate-pulse">?</span>
          </div>
        </div>

        {/* Card Face Up (Front) */}
        <div
          className={`absolute inset-0 rounded-2xl flex items-center justify-center text-4xl sm:text-5xl font-bold bg-zinc-950 border-2 select-none ${
            card.isMatched
              ? 'border-emerald-500/80 bg-zinc-900/50 text-emerald-400'
              : 'border-[#00E5FF]/80 text-[#00E5FF] shadow-[0_0_15px_rgba(0,229,255,0.2)]'
          }`}
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {card.content}
        </div>
      </div>
    </div>
  );
};
