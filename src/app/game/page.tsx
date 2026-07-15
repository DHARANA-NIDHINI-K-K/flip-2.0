'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Gamepad2, Home } from 'lucide-react';
import { useMemoryGame } from '../../hooks/useMemoryGame';
import { Card } from '../../components/game/Card';
import { StatsPanel } from '../../components/game/StatsPanel';
import { ControlPanel } from '../../components/game/ControlPanel';
import { WinModal } from '../../components/game/WinModal';

export default function GamePage() {
  const {
    cards,
    moves,
    elapsedTime,
    isWon,
    difficulty,
    theme,
    handleCardClick,
    changeDifficulty,
    changeTheme,
    restartGame
  } = useMemoryGame();

  const [reviewMode, setReviewMode] = useState<boolean>(false);

  // Close win modal but stay on page (review mode)
  const handleCloseWinModal = () => {
    setReviewMode(true);
  };

  const handleRestart = () => {
    setReviewMode(false);
    restartGame();
  };

  return (
    <main className="min-h-screen bg-[#0F0F12] text-white flex flex-col items-center justify-between p-4 sm:p-6 overflow-hidden relative selection:bg-[#00E5FF]/30">
      {/* Decorative Neon Glowing Accents */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#00E5FF]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Game Page Header */}
      <header className="w-full max-w-5xl flex items-center justify-between py-3 border-b border-zinc-900/50 mb-4 sm:mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 shadow-[0_0_10px_rgba(0,229,255,0.1)]">
            <Gamepad2 className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black tracking-tight text-white">NEON MATCH</h1>
            <p className="text-xxs text-zinc-500 font-mono">BRAIN_SPEED_OPTIMIZER_v1.0</p>
          </div>
        </div>
        <Link
          href="/"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all text-xs font-semibold border border-zinc-800 cursor-pointer active:scale-95"
        >
          <Home className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Portfolio Home</span>
        </Link>
      </header>

      {/* Main Stats and Board Workspace */}
      <section className="flex-1 w-full max-w-4xl flex flex-col items-center justify-center gap-6 z-10">
        
        {/* Current State Board */}
        <div className="w-full flex justify-center">
          <div
            className={`grid gap-2 sm:gap-3 w-full max-w-[340px] sm:max-w-[480px] p-2 bg-zinc-950/60 border border-zinc-900 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${
              difficulty === 'easy' ? 'grid-cols-4' : 'grid-cols-6'
            }`}
          >
            {cards.map((card, idx) => (
              <Card
                key={card.id}
                card={card}
                onClick={() => handleCardClick(idx)}
                index={idx}
              />
            ))}
          </div>
        </div>

        {/* Live Statistics */}
        <StatsPanel moves={moves} elapsedTime={elapsedTime} />
      </section>

      {/* Configuration Selectors & Control Options */}
      <footer className="w-full py-4 mt-6 z-10">
        <ControlPanel
          difficulty={difficulty}
          theme={theme}
          changeDifficulty={changeDifficulty}
          changeTheme={changeTheme}
          restartGame={handleRestart}
        />
      </footer>

      {/* Win dialogue overlay */}
      <WinModal
        isOpen={isWon && !reviewMode}
        moves={moves}
        elapsedTime={elapsedTime}
        onRestart={handleRestart}
        onClose={handleCloseWinModal}
      />
    </main>
  );
}
