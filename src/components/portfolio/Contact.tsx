'use client';

import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, Sparkles, AlertCircle } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setSubmitStatus('error');
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate mock API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="py-20 bg-[#070B19] text-white relative border-t border-zinc-900 overflow-hidden"
    >
      {/* Decorative Blur Accent */}
      <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="p-2 rounded-xl bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 mb-3">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Get In Touch</h2>
          <div className="w-12 h-1 bg-[#00E5FF] rounded-full mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 max-w-5xl mx-auto items-stretch">
          {/* Column 1: Contact Details & Links */}
          <div className="md:col-span-5 flex flex-col justify-between space-y-8 bg-[#0B132B]/35 border border-zinc-900 p-6 sm:p-8 rounded-3xl">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold tracking-tight text-white">Let&apos;s Build Together</h3>
              <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                Have an exciting project idea, internship opportunity, or just want to chat about web state management and game loops? Drop a message!
              </p>
            </div>

            {/* Link Options */}
            <div className="space-y-4 pt-4">
              <a
                href={`mailto:${portfolioData.email}`}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-zinc-950/60 border border-zinc-900 hover:border-[#00E5FF]/30 transition-all group"
              >
                <div className="p-2 bg-[#00E5FF]/10 text-[#00E5FF] rounded-xl border border-[#00E5FF]/20 group-hover:bg-[#00E5FF]/20 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xxs text-zinc-500 font-bold uppercase tracking-wider">Email Address</p>
                  <p className="text-sm font-semibold text-white mt-0.5">{portfolioData.email}</p>
                </div>
              </a>

              <a
                href={portfolioData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-zinc-950/60 border border-zinc-900 hover:border-purple-500/30 transition-all group"
              >
                <div className="p-2 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20 group-hover:bg-purple-500/20 transition-all">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xxs text-zinc-500 font-bold uppercase tracking-wider">GitHub Profile</p>
                  <p className="text-sm font-semibold text-white mt-0.5">{portfolioData.github.replace('https://', '')}</p>
                </div>
              </a>

              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-zinc-950/60 border border-zinc-900 hover:border-[#00E5FF]/30 transition-all group"
              >
                <div className="p-2 bg-[#00E5FF]/10 text-[#00E5FF] rounded-xl border border-[#00E5FF]/20 group-hover:bg-[#00E5FF]/20 transition-all">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xxs text-zinc-500 font-bold uppercase tracking-wider">LinkedIn Network</p>
                  <p className="text-sm font-semibold text-white mt-0.5">{portfolioData.linkedin.replace('https://', '')}</p>
                </div>
              </a>
            </div>
          </div>

          {/* Column 2: Contact Form */}
          <div className="md:col-span-7 bg-[#0B132B]/35 border border-zinc-900 p-6 sm:p-8 rounded-3xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="form-name" className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">Your Name</label>
                  <input
                    id="form-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter name"
                    className="w-full bg-zinc-950/80 border border-zinc-900 focus:border-[#00E5FF] focus:outline-none rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="form-email" className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">Email Address</label>
                  <input
                    id="form-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email"
                    className="w-full bg-zinc-950/80 border border-zinc-900 focus:border-[#00E5FF] focus:outline-none rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="form-message" className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">Message Content</label>
                <textarea
                  id="form-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type message..."
                  rows={4}
                  className="w-full bg-zinc-950/80 border border-zinc-900 focus:border-[#00E5FF] focus:outline-none rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 transition-all resize-none"
                />
              </div>

              {/* Status Alert Panels */}
              {submitStatus === 'success' && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium animate-in fade-in">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Message sent! I&apos;ll read this right after resolving my latest build lints.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium animate-in fade-in">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Validation Error: Please fill in all fields before sending!</span>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-6 rounded-xl bg-[#00E5FF] text-black font-extrabold flex items-center justify-center gap-2 hover:bg-[#00c5db] transition-all disabled:opacity-50 cursor-pointer active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <span>Transmitting...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};
