import { useEffect, useState, type MouseEvent } from 'react';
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

export type PageRoute =
  | '/'
  | '/research'
  | '/projects'
  | '/publications'
  | '/teaching'
  | '/awards'
  | '/contact';

const VALID_ROUTES = new Set<PageRoute>([
  '/',
  '/research',
  '/projects',
  '/publications',
  '/teaching',
  '/awards',
  '/contact',
]);

const PAGE_TITLES: Record<PageRoute, string> = {
  '/': 'Prof. Amit Kumar — Department of Geography, Banaras Hindu University',
  '/research': 'Research & Impact — Prof. Amit Kumar, BHU',
  '/projects': 'Funded Projects — Prof. Amit Kumar, BHU',
  '/publications': 'Publications & Books — Prof. Amit Kumar, BHU',
  '/teaching': 'Teaching & Supervision — Prof. Amit Kumar, BHU',
  '/awards': 'Awards & Fellowships — Prof. Amit Kumar, BHU',
  '/contact': 'Contact — Prof. Amit Kumar, BHU',
};

function resolveRoute(pathname: string, hash: string): PageRoute {
  const cleanHash = hash.replace('#', '');
  if (cleanHash && VALID_ROUTES.has(`/${cleanHash}` as PageRoute)) {
    return `/${cleanHash}` as PageRoute;
  }
  const normalized = pathname.length > 1 && pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname;
  if (VALID_ROUTES.has(normalized as PageRoute)) {
    return normalized as PageRoute;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    resolveRoute(window.location.pathname, window.location.hash)
  );

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname, window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: PageRoute) => {
    if (path !== route) {
      window.history.pushState(null, '', path);
      setRoute(path);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleLinkClick = (path: PageRoute) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Navbar currentRoute={route} onNavigate={handleLinkClick} />

      <main id="main-content" className="flex-1">
        {route === '/' && (
          <>
            <Hero onNavigate={handleLinkClick} />
            <AboutSection />
          </>
        )}

        {route === '/research' && (
          <>
            <ResearchSection />
            <MetricsCharts />
          </>
        )}

        {route === '/projects' && <ProjectsSection />}

        {route === '/publications' && (
          <>
            <PublicationsSection />
            <BooksEditorialSection />
          </>
        )}

        {route === '/teaching' && <TeachingSection onNavigate={handleLinkClick} />}

        {route === '/awards' && <AwardsSection />}

        {route === '/contact' && <ContactSection />}
      </main>

      <Footer />
    </div>
  );
}
