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

// All page sections (for accurate scroll-spy mapping into the 6 navbar items)
const OBSERVED_SECTIONS = [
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

const NAV_SECTION_IDS = new Set([
  'research',
  'projects',
  'publications',
  'teaching',
  'awards',
  'contact',
]);

// Map non-nav sections to the nearest preceding nav item so highlight stays aligned
const SECTION_TO_NAV: Record<string, string> = {
  about: '',
  research: 'research',
  metrics: 'research',
  projects: 'projects',
  publications: 'publications',
  editorial: 'publications',
  teaching: 'teaching',
  awards: 'awards',
  contact: 'contact',
};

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
  const [activeSection, setActiveSection] = useState<string>('');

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
    let allowHashClear = !window.location.hash;

    const syncSectionAndHash = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      let visibleId = '';

      if (atBottom) {
        visibleId = 'contact';
      } else if (window.scrollY >= 240) {
        for (const id of OBSERVED_SECTIONS) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 180) {
            visibleId = id;
          }
        }
      }

      if (visibleId) allowHashClear = true;

      const nextNav = visibleId ? (SECTION_TO_NAV[visibleId] ?? '') : '';
      setActiveSection(nextNav);

      // Keep URL hash matched to the visible section without clobbering initial deep links
      if (!allowHashClear && !visibleId) return;

      const targetHash = visibleId && NAV_SECTION_IDS.has(visibleId)
        ? `#${visibleId}`
        : nextNav
          ? `#${nextNav}`
          : '';

      const currentHash = window.location.hash;
      if (targetHash !== currentHash) {
        const nextUrl = targetHash
          ? `${window.location.pathname}${window.location.search}${targetHash}`
          : `${window.location.pathname}${window.location.search}`;
        window.history.replaceState(null, '', nextUrl);
      }
    };

    const onHashChange = () => {
      const id = window.location.hash.replace('#', '');
      if (NAV_SECTION_IDS.has(id)) {
        allowHashClear = true;
        setActiveSection(id);
      } else if (!id || id === 'top' || id === 'about') {
        setActiveSection('');
      }
    };

    const initialHash = window.location.hash.replace('#', '');
    if (NAV_SECTION_IDS.has(initialHash)) {
      setActiveSection(initialHash);
    } else {
      syncSectionAndHash();
    }

    window.addEventListener('scroll', syncSectionAndHash, { passive: true });
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('scroll', syncSectionAndHash);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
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
