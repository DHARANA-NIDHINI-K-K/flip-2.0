'use client';

import React from 'react';
import Link from 'next/link';
import { Briefcase, ExternalLink, Github, Gamepad2, Layers } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="py-20 bg-[#0A0D1A] text-white relative border-t border-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-3">
            <Briefcase className="w-5 h-5" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Featured Projects</h2>
          <div className="w-12 h-1 bg-purple-500 rounded-full mt-3" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {portfolioData.projects.map((proj) => {
            const isGame = proj.liveUrl === '/game';
            
            return (
              <div
                key={proj.title}
                className={`rounded-3xl bg-[#0B132B]/20 border p-6 flex flex-col justify-between hover:-translate-y-2 transition-all duration-300 shadow-xl relative overflow-hidden group ${
                  isGame
                    ? 'border-[#00E5FF]/40 shadow-[0_0_20px_rgba(0,229,255,0.05)] hover:border-[#00E5FF]/60 hover:shadow-[0_0_25px_rgba(0,229,255,0.15)] bg-gradient-to-b from-[#0B132B]/35 to-[#121c3b]/35'
                    : 'border-zinc-800/80 hover:border-purple-500/40 hover:shadow-[0_0_20px_rgba(217,70,239,0.05)]'
                }`}
              >
                {/* Visual Glow Layer for Interactive Game Card */}
                {isGame && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#00E5FF]/10 rounded-full blur-2xl pointer-events-none group-hover:bg-[#00E5FF]/20 transition-all" />
                )}

                <div className="space-y-4">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between">
                    {isGame ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/20 text-[#00E5FF] text-xxs font-black tracking-wider uppercase animate-pulse">
                        <Gamepad2 className="w-3.5 h-3.5" />
                        <span>Interactive Demo</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xxs font-black tracking-wider uppercase">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Project Card</span>
                      </span>
                    )}
                  </div>

                  {/* Project Title */}
                  <h3 className={`text-xl font-bold text-white tracking-wide group-hover:text-white transition-colors ${isGame ? 'group-hover:text-[#00E5FF]' : 'group-hover:text-purple-400'}`}>
                    {proj.title}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                    {proj.description}
                  </p>
                </div>

                <div className="mt-6 space-y-5">
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-md bg-zinc-950/80 text-zinc-400 border border-zinc-900"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center justify-between pt-4 border-t border-zinc-900/60">
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors font-semibold"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code Repository</span>
                    </a>

                    {isGame ? (
                      <Link
                        href={proj.liveUrl}
                        className="flex items-center gap-1.5 text-xs text-[#00E5FF] hover:underline font-black tracking-wider uppercase active:scale-95 transition-all"
                      >
                        <span>Launch App</span>
                        <ExternalLink className="w-4 h-4 animate-bounce" />
                      </Link>
                    ) : (
                      <a
                        href={proj.liveUrl}
                        className="flex items-center gap-1.5 text-xs text-purple-400 hover:underline font-bold"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
