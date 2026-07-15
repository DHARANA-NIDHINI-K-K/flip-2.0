export interface Skill {
  name: string;
  category: 'frontend' | 'styling' | 'gamedev' | 'tools';
  level: number; // percentage
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  isFeatured?: boolean;
}

export interface PortfolioData {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  skills: Skill[];
  projects: Project[];
}

export const portfolioData: PortfolioData = {
  name: "Alex Developer",
  role: "Frontend Engineer & Game Dev",
  tagline: "I build responsive web apps and interactive digital experiences.",
  bio: "Hello! I am a software engineering student specializing in React, Next.js, and UI/UX design. I love bridging the gap between clean, maintainable code and eye-catching aesthetics. Whether it's crafting slick glassmorphism landing pages or building optimized game states, I strive to build applications that feel alive. When I'm not coding, you can find me analyzing game design patterns or contributing to open-source UI libraries.",
  email: "hello@alexdeveloper.com",
  github: "https://github.com/example-username",
  linkedin: "https://linkedin.com/in/example-username",
  skills: [
    // Frontend
    { name: "React / React 19", category: "frontend", level: 90 },
    { name: "Next.js (App Router)", category: "frontend", level: 85 },
    { name: "TypeScript", category: "frontend", level: 80 },
    { name: "JavaScript (ES6+)", category: "frontend", level: 92 },
    // Styling
    { name: "Tailwind CSS", category: "styling", level: 95 },
    { name: "CSS Grid / Flexbox", category: "styling", level: 95 },
    { name: "Glassmorphism / Neon UI", category: "styling", level: 85 },
    // Game Dev
    { name: "State Game Loop Logic", category: "gamedev", level: 80 },
    { name: "HTML5 Canvas API", category: "gamedev", level: 70 },
    { name: "SVG / Micro-animations", category: "gamedev", level: 75 },
    // Tools
    { name: "Git & GitHub", category: "tools", level: 85 },
    { name: "Vercel / Netlify", category: "tools", level: 90 },
    { name: "Chrome DevTools", category: "tools", level: 88 }
  ],
  projects: [
    {
      title: "Interactive Memory Matching Game",
      description: "A high-performance memory matching game featuring high-contrast dark neon styling, custom game logic hooks, variable grid difficulties (4x4, 6x6), elapsed timers, move trackers, and quirky humorous response modals.",
      tech: ["Next.js", "React Hooks", "Tailwind CSS", "TypeScript"],
      liveUrl: "/game",
      githubUrl: "https://github.com/example-username/memory-matching-game",
      isFeatured: true
    },
    {
      title: "Sleek Glassmorphism Portfolio",
      description: "My personal developer portfolio built using Next.js App Router. Implements responsive layouts, smooth scrolling navigation, custom SVGs, centralized configurations, and premium UI styling.",
      tech: ["Next.js", "Tailwind CSS", "TypeScript", "Vercel"],
      liveUrl: "#hero",
      githubUrl: "https://github.com/example-username/dev-portfolio",
      isFeatured: false
    },
    {
      title: "Aura AI Chat Client",
      description: "A mock frontend interface for an AI assistant. Built with sleek glassmorphism dashboard panels, smooth entry animations, real-time message streams, and multiple workspace channels.",
      tech: ["React", "Tailwind CSS", "HTML5", "CSS Gradients"],
      liveUrl: "https://example-username.github.io/aura-ai-mock",
      githubUrl: "https://github.com/example-username/aura-ai-mock",
      isFeatured: false
    }
  ]
};
