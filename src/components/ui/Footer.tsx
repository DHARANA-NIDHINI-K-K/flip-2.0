'use client';

import React from 'react';
import { portfolioData } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#070B19] border-t border-zinc-900/60 py-8 select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left copyright details */}
        <p className="text-zinc-500 text-xs font-medium font-mono">
          &copy; {currentYear} {portfolioData.name.toUpperCase()}. Built with Next.js &amp; Tailwind CSS.
        </p>

        {/* Right tags */}
        <div className="flex items-center gap-4 text-xs font-mono text-zinc-600">
          <span>ENV: PRODUCTION</span>
          <span>•</span>
          <span>STATUS: ONLINE</span>
        </div>
      </div>
    </footer>
  );
};
