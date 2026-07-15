'use client';

import React from 'react';
import { User, GraduationCap, Code2, Terminal } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-20 bg-[#0A0D1A] text-white overflow-hidden border-t border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-3">
            <User className="w-5 h-5" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">About Me</h2>
          <div className="w-12 h-1 bg-purple-500 rounded-full mt-3" />
        </div>

        {/* content container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          
          {/* Visual Profile Avatar Placeholder (CSS Art/Gradients) */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-64 h-64 rounded-3xl overflow-hidden bg-gradient-to-br from-[#0B132B] to-[#1C2541] border border-zinc-800 p-2 flex items-center justify-center shadow-2xl hover:border-purple-500/30 transition-all group">
              {/* Outer decorative rings */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#00E5FF]/20 via-transparent to-purple-500/20 animate-pulse" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-dashed border-zinc-800 animate-[spin_40s_linear_infinite]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-zinc-700/50 animate-[spin_20s_linear_infinite_reverse]" />
              
              {/* Core logo representation */}
              <div className="z-10 bg-zinc-950/80 border border-zinc-800 w-32 h-32 rounded-2xl flex flex-col items-center justify-center shadow-inner group-hover:scale-105 transition-transform duration-300">
                <Terminal className="w-10 h-10 text-[#00E5FF] mb-2" />
                <span className="text-xxs font-mono tracking-wider text-zinc-500">SYSTEM_ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Text Description and Quick stats */}
          <div className="md:col-span-8 space-y-6">
            <h3 className="text-2xl font-bold text-white">
              Slinging JS, building layout structures, and loving game loops.
            </h3>
            
            <p className="text-zinc-400 text-base leading-relaxed">
              {portfolioData.bio}
            </p>

            {/* Quick Cards Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900 flex items-start gap-3 hover:border-zinc-800 transition-colors">
                <div className="p-2 rounded-xl bg-[#00E5FF]/10 text-[#00E5FF] mt-0.5">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Focus Area</h4>
                  <p className="text-zinc-400 text-xs mt-0.5">Component optimization, state design, and responsive visuals.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900 flex items-start gap-3 hover:border-zinc-800 transition-colors">
                <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 mt-0.5">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Education</h4>
                  <p className="text-zinc-400 text-xs mt-0.5">Computer Science Major focusing on modern web stacks.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
