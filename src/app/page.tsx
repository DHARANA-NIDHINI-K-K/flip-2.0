'use client';

import React from 'react';
import { Navbar } from '../components/portfolio/Navbar';
import { Hero } from '../components/portfolio/Hero';
import { About } from '../components/portfolio/About';
import { Skills } from '../components/portfolio/Skills';
import { Projects } from '../components/portfolio/Projects';
import { Contact } from '../components/portfolio/Contact';
import { Footer } from '../components/ui/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070B19] text-white flex flex-col font-sans selection:bg-[#00E5FF]/20 overflow-x-hidden scroll-smooth">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Page Layout Wrapper */}
      <main className="flex-1">
        {/* Intro Tag & Titles */}
        <Hero />
        
        {/* Bio & Educations Card */}
        <About />
        
        {/* Skills categories grid */}
        <Skills />
        
        {/* Dynamic Project Showcases */}
        <Projects />
        
        {/* Feedback form */}
        <Contact />
      </main>

      {/* Footer section */}
      <Footer />
    </div>
  );
}
