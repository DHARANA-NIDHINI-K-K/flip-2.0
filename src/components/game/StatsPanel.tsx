'use client';

import React from 'react';
import { Timer, Hash } from 'lucide-react';

interface StatsPanelProps {
  moves: number;
  elapsedTime: number;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ moves, elapsedTime }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="grid grid-cols-2 gap-4 w-full max-w-md mx-auto">
      {/* Timer Display */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#00E5FF]/10 text-[#00E5FF]">
            <Timer className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-zinc-400 font-medium">Time Elapsed</p>
            <p className="text-lg font-bold text-white font-mono tracking-wider">{formatTime(elapsedTime)}</p>
          </div>
        </div>
      </div>

      {/* Move Counter Display */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
            <Hash className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-zinc-400 font-medium">Total Moves</p>
            <p className="text-lg font-bold text-white font-mono tracking-wider">{moves}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
