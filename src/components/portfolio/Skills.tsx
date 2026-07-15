'use client';

import React, { useState } from 'react';
import { Layers, Monitor, Sliders, Settings } from 'lucide-react';
import { portfolioData, Skill } from '../../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'styling' | 'gamedev' | 'tools'>('all');

  const categories = [
    { id: 'all', name: 'All Skills', icon: Layers },
    { id: 'frontend', name: 'Frontend Stacks', icon: Monitor },
    { id: 'styling', name: 'Layouts & Style', icon: Sliders },
    { id: 'gamedev', name: 'Interactive / Gaming', icon: Settings },
  ];

  const filteredSkills = activeCategory === 'all'
    ? portfolioData.skills
    : portfolioData.skills.filter(skill => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="py-20 bg-[#070B19] text-white relative border-t border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="p-2 rounded-xl bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 mb-3">
            <Layers className="w-5 h-5" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Skills &amp; Technologies</h2>
          <div className="w-12 h-1 bg-[#00E5FF] rounded-full mt-3" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-2xl mx-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all border cursor-pointer active:scale-95 ${
                  activeCategory === cat.id
                    ? 'bg-[#00E5FF] text-black border-[#00E5FF] shadow-[0_0_15px_rgba(0,229,255,0.3)]'
                    : 'bg-zinc-900/60 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skills grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="p-5 rounded-2xl bg-[#0B132B]/30 border border-zinc-800/80 hover:border-[#00E5FF]/30 hover:bg-[#0B132B]/50 transition-all duration-300 shadow-lg group relative overflow-hidden"
            >
              {/* Top border neon line glow on hover */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-white tracking-wide text-sm">{skill.name}</span>
                <span className="font-mono text-xs text-[#00E5FF] font-semibold">{skill.level}%</span>
              </div>
              
              {/* Progress bar indicator */}
              <div className="w-full h-2 rounded-full bg-zinc-950/80 overflow-hidden border border-zinc-900">
                <div
                  className="h-full bg-gradient-to-r from-[#00E5FF] to-purple-500 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
