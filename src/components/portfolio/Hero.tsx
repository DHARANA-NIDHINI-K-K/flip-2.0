'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Sparkles, Gamepad2 } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const Hero: React.FC = () => {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-[#070B19] overflow-hidden pt-20 px-4 select-none"
    >
      {/* Dynamic Background Radial Gradients */}
      <div className="absolute top-[20%] left-[10%] w-[30rem] h-[30rem] rounded-full bg-[#00E5FF]/10 blur-[130px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[25rem] h-[25rem] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-20" />

      <div className="max-w-4xl mx-auto text-center z-10 space-y-6 sm:space-y-8">
        
        {/* Floating Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/20 text-[#00E5FF] text-xs font-semibold tracking-wide uppercase animate-bounce">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Available for Internships &amp; Roles</span>
        </div>

        {/* Hero Title */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-none">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-[#00E5FF] via-purple-400 to-[#D946EF] bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(0,229,255,0.2)]">
              {portfolioData.name}
            </span>
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-zinc-300">
            {portfolioData.role}
          </p>
        </div>

        {/* Tagline */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-400 font-medium leading-relaxed px-4">
          {portfolioData.tagline}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 px-6">
          <a
            href="#projects"
            onClick={(e) => handleSmoothScroll(e, '#projects')}
            className="group w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-white text-black font-extrabold hover:bg-zinc-100 transition-all cursor-pointer shadow-[0_4px_20px_rgba(255,255,255,0.1)] active:scale-[0.98]"
          >
            <span>View My Work</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleSmoothScroll(e, '#contact')}
            className="w-full sm:w-auto flex items-center justify-center py-3 px-6 rounded-xl bg-zinc-900 text-zinc-300 font-semibold border border-zinc-800 hover:text-white hover:border-zinc-700 transition-all cursor-pointer active:scale-[0.98]"
          >
            <span>Contact Me</span>
          </a>
        </div>

        {/* Mini Game Callout Card (Recruiter Hook) */}
        <div className="pt-8 sm:pt-12 px-4 max-w-lg mx-auto">
          <div className="bg-[#0B132B]/50 border border-zinc-800/80 rounded-2xl p-5 backdrop-blur-md hover:border-[#00E5FF]/30 transition-all group flex flex-col sm:flex-row items-center gap-4 shadow-xl">
            <div className="p-3 bg-[#00E5FF]/10 text-[#00E5FF] rounded-xl border border-[#00E5FF]/20 group-hover:animate-pulse">
              <Gamepad2 className="w-8 h-8" />
            </div>
            <div className="text-center sm:text-left flex-1 space-y-1">
              <h4 className="text-white text-sm font-extrabold tracking-wide uppercase">Interactive Sandbox</h4>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Test my Next.js state management skills live! Play a fast, neon-themed Memory Match Game right on this site.
              </p>
            </div>
            <Link
              href="/game"
              className="w-full sm:w-auto shrink-0 flex items-center justify-center px-4 py-2 text-xs font-black tracking-wider uppercase bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/40 rounded-xl hover:bg-[#00E5FF] hover:text-black transition-all cursor-pointer"
            >
              Play Game
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};
