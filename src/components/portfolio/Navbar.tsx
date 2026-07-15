'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Gamepad2 } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Track active section on scroll
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      setIsOpen(false);
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#0B132B]/85 backdrop-blur-md border-b border-zinc-800/80 shadow-[0_4px_30px_rgba(0,0,0,0.4)]' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo / Brand Name */}
          <Link href="#hero" className="flex items-center gap-2 group cursor-pointer" onClick={(e) => handleSmoothScroll(e, '#hero')}>
            <span className="text-xl font-black text-white tracking-wider bg-clip-text bg-gradient-to-r from-[#00E5FF] to-purple-500 group-hover:opacity-80 transition-opacity">
              {portfolioData.name.toUpperCase()}
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className={`text-sm font-semibold tracking-wide transition-all ${
                  activeSection === link.id
                    ? 'text-[#00E5FF] shadow-[0_2px_0_0_#00E5FF]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            
            {/* Direct Link to the Interactive Game Page */}
            <Link
              href="/game"
              className="flex items-center gap-2 px-4 py-2 text-xs font-black tracking-wider uppercase bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 rounded-xl hover:bg-[#00E5FF]/20 hover:border-[#00E5FF]/50 transition-all shadow-[0_0_15px_rgba(0,229,255,0.1)] active:scale-95 cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4 animate-bounce" />
              <span>Play Memory Game</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800/50 focus:outline-none transition-all cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100 border-b border-zinc-800' : 'max-h-0 opacity-0'
        } bg-[#0B132B]/95 backdrop-blur-lg`}
      >
        <div className="px-2 pt-2 pb-6 space-y-2 sm:px-3 text-center flex flex-col items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className={`block w-full py-2.5 px-3 text-base font-semibold tracking-wide transition-all ${
                activeSection === link.id
                  ? 'text-[#00E5FF] bg-[#00E5FF]/5 rounded-xl'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 w-full px-4">
            <Link
              href="/game"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 rounded-xl font-black text-sm uppercase tracking-wider shadow-[0_0_15px_rgba(0,229,255,0.15)] hover:bg-[#00E5FF]/20 cursor-pointer"
            >
              <Gamepad2 className="w-4.5 h-4.5" />
              <span>Play Memory Game</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
