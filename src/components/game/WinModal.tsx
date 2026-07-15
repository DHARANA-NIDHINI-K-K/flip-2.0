'use client';

import React, { useEffect, useState } from 'react';
import { Trophy, RefreshCw, Star, X } from 'lucide-react';

interface WinModalProps {
  isOpen: boolean;
  moves: number;
  elapsedTime: number;
  onRestart: () => void;
  onClose: () => void;
}

const QUIRKY_MESSAGES = [
  "Brain optimization complete! Recalibrating intellect modules...",
  "Recruiters are shedding happy tears looking at this state efficiency!",
  "Unbelievable memory! Are you part cyborg? 🤖",
  "You matched them all faster than index.css loaded!",
  "A performance grade: O(1) intelligence! 🧠",
  "Congratulations, you have unlocked the legendary Developer tier!",
  "We are currently sending your score to the Silicon Valley Hall of Fame."
];

export const WinModal: React.FC<WinModalProps> = ({
  isOpen,
  moves,
  elapsedTime,
  onRestart,
  onClose
}) => {
  const [funnyQuote, setFunnyQuote] = useState("");

  useEffect(() => {
    if (isOpen) {
      const randomIndex = Math.floor(Math.random() * QUIRKY_MESSAGES.length);
      setFunnyQuote(QUIRKY_MESSAGES[randomIndex]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative bg-zinc-950 border-2 border-[#00E5FF] rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-[0_0_50px_rgba(0,229,255,0.3)] transform transition-all duration-300 animate-in fade-in scale-in">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 right-top top-4 p-1.5 rounded-full hover:bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Big Neon Cup Icon */}
        <div className="inline-flex p-4 rounded-full bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 mb-5 relative">
          <Trophy className="w-12 h-12 animate-bounce" />
          <Star className="absolute top-2 right-2 w-4 h-4 text-yellow-400 animate-pulse" />
          <Star className="absolute bottom-2 left-2 w-4 h-4 text-purple-400 animate-pulse delay-100" />
        </div>

        {/* Quirky Header */}
        <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">
          VICTORY DETECTED!
        </h2>
        
        {/* Quirky Bio line */}
        <p className="text-sm italic text-zinc-400 px-4 mb-6">
          &ldquo;{funnyQuote}&rdquo;
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 bg-zinc-900/50 border border-zinc-900 rounded-2xl p-4 mb-6">
          <div>
            <p className="text-xs text-zinc-500 font-semibold uppercase">Total Time</p>
            <p className="text-xl font-bold text-white font-mono">{formatTime(elapsedTime)}</p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 font-semibold uppercase">Moves Played</p>
            <p className="text-xl font-bold text-white font-mono">{moves} turns</p>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col gap-3">
          <button
            onClick={onRestart}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#D946EF] hover:from-[#00c5db] hover:to-[#be3ccf] text-black font-extrabold shadow-lg transition-all active:scale-[0.98] cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Play Again</span>
          </button>
          
          <button
            onClick={onClose}
            className="w-full py-2.5 px-6 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-semibold transition-all cursor-pointer"
          >
            Review Board State
          </button>
        </div>
      </div>
    </div>
  );
};
