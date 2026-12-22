import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AwardsSection } from './components/AwardsSection';
import { BooksEditorialSection } from './components/BooksEditorialSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MetricsCharts } from './components/MetricsCharts';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { PublicationsSection } from './components/PublicationsSection';
import { ResearchSection } from './components/ResearchSection';
import { TeachingSection } from './components/TeachingSection';
import type { ThemeMode } from './types';

const SECTION_IDS = [
  'about',
  'research',
  'metrics',
  'projects',
  'publications',
  'editorial',
  'teaching',
  'awards',
  'contact',
];

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('theme-preference');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('about');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    try {
      localStorage.setItem('theme-preference', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('theme-preference')) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + 140;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900 transition-colors duration-200 dark:bg-[#090e14] dark:text-slate-100">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <ResearchSection />
        <MetricsCharts theme={theme} />
        <ProjectsSection />
        <PublicationsSection />
        <BooksEditorialSection />
        <TeachingSection />
        <AwardsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
