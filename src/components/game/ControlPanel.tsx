'use client';

import React from 'react';
import Link from 'next/link';
import { RefreshCw, ArrowLeft } from 'lucide-react';
import { DifficultyLevel, GameTheme } from '../../types/game';

interface ControlPanelProps {
  difficulty: DifficultyLevel;
  theme: GameTheme;
  changeDifficulty: (diff: DifficultyLevel) => void;
  changeTheme: (theme: GameTheme) => void;
  restartGame: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  difficulty,
  theme,
  changeDifficulty,
  changeTheme,
  restartGame
}) => {
  return (
    <div className="w-full max-w-md mx-auto bg-zinc-900/50 border border-zinc-800 rounded-3xl p-5 space-y-5 backdrop-blur-md">
      <div className="flex justify-between items-center">
        <Link 
          href="/" 
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Game</span>
        </Link>
        <button
          onClick={restartGame}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#00E5FF]/10 text-[#00E5FF] hover:bg-[#00E5FF]/20 border border-[#00E5FF]/20 transition-all font-semibold text-xs cursor-pointer active:scale-95"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Board</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Difficulty Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Difficulty</label>
          <div className="flex rounded-xl bg-zinc-950 p-1 border border-zinc-800">
            <button
              onClick={() => changeDifficulty('easy')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                difficulty === 'easy'
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              4x4 Grid
            </button>
            <button
              onClick={() => changeDifficulty('hard')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                difficulty === 'hard'
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              6x6 Grid
            </button>
          </div>
        </div>

        {/* Theme Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Theme Pack</label>
          <select
            value={theme}
            onChange={(e) => changeTheme(e.target.value as GameTheme)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs font-bold text-white focus:outline-none focus:border-[#00E5FF] transition-all cursor-pointer"
          >
            <option value="emojis">🎮 Emojis Mix</option>
            <option value="animals">🦁 Animal Kingdom</option>
            <option value="numbers">🔢 Cyber Numbers</option>
            <option value="tech">👾 Tech Pack</option>
          </select>
        </div>
      </div>
    </div>
  );
};
