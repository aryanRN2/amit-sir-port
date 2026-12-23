import { useEffect, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { AiPage } from './components/AiPage';
import { AwardsSection } from './components/AwardsSection';
import { BooksEditorialSection } from './components/BooksEditorialSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HomeSections } from './components/HomeSections';
import { MetricsCharts } from './components/MetricsCharts';
import { ParticleStage } from './components/ParticleStage';
import { ProfessorChat } from './components/ProfessorChat';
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
  | '/contact'
  | '/ai';

const VALID_ROUTES = new Set<PageRoute>([
  '/',
  '/research',
  '/projects',
  '/publications',
  '/teaching',
  '/awards',
  '/contact',
  '/ai',
]);

const PAGE_TITLES: Record<PageRoute, string> = {
  '/': 'Prof. Amit Kumar — Department of Geography, Banaras Hindu University',
  '/research': 'Research & Impact — Prof. Amit Kumar, BHU',
  '/projects': 'Funded Projects — Prof. Amit Kumar, BHU',
  '/publications': 'Publications & Books — Prof. Amit Kumar, BHU',
  '/teaching': 'Teaching & Supervision — Prof. Amit Kumar, BHU',
  '/awards': 'Awards & Fellowships — Prof. Amit Kumar, BHU',
  '/contact': 'Contact — Prof. Amit Kumar, BHU',
  '/ai': 'AI Assistant — Prof. Amit Kumar, BHU',
};

function resolveRoute(pathname: string, hash: string): PageRoute {
  const cleanHash = hash.replace('#', '');
  if (cleanHash && VALID_ROUTES.has(`/${cleanHash}` as PageRoute)) {
    return `/${cleanHash}` as PageRoute;
  }
  const normalized =
    pathname.length > 1 && pathname.endsWith('/')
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
    const onHashOrPop = () => {
      setRoute(resolveRoute(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', onHashOrPop);
    window.addEventListener('hashchange', onHashOrPop);
    return () => {
      window.removeEventListener('popstate', onHashOrPop);
      window.removeEventListener('hashchange', onHashOrPop);
    };
  }, []);

  const selectSection = (path: PageRoute, scrollToContent?: boolean) => {
    const leavingAi = route === '/ai' && path !== '/ai';
    const enteringAi = path === '/ai' && route !== '/ai';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isBelowHero = window.scrollY > window.innerHeight * 0.6;

    const applyRouteChange = (sync: boolean) => {
      const updateState = () => {
        if (path !== route) setRoute(path);
      };

      if (path !== route) {
        if (sync) flushSync(updateState);
        else updateState();

        if (path === '/ai') {
          window.history.pushState(null, '', '/ai');
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          return;
        }
        const nextUrl = path === '/' ? '/' : `/#${path.slice(1)}`;
        window.history[leavingAi ? 'pushState' : 'replaceState'](null, '', nextUrl);
      }

      if (path === '/ai') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }

      if (leavingAi) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        if (scrollToContent && path !== '/') {
          window.requestAnimationFrame(() => {
            document
              .getElementById('section-content')
              ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
          });
        }
        return;
      }

      if (scrollToContent || (isBelowHero && path !== '/')) {
        window.requestAnimationFrame(() => {
          document
            .getElementById('section-content')
            ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        });
      } else if (path === '/' && isBelowHero) {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    };

    const docEl = document.documentElement;
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { finished?: Promise<void> };
    };
    if ((enteringAi || leavingAi) && !prefersReducedMotion && typeof docWithVT.startViewTransition === 'function') {
      docEl.dataset.vt = enteringAi ? 'to-ai' : 'from-ai';
      const transition = docWithVT.startViewTransition(() => {
        applyRouteChange(true);
      });
      transition?.finished?.finally(() => {
        delete docEl.dataset.vt;
      });
    } else {
      applyRouteChange(false);
    }
  };

  const handleLinkClick =
    (path: PageRoute, opts?: { scrollToContent?: boolean }) =>
    (e: MouseEvent<HTMLAnchorElement>) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      selectSection(path, opts?.scrollToContent);
    };

  if (route === '/ai') {
    return <AiPage onNavigate={handleLinkClick} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)]">
      <ParticleStage currentRoute={route} onNavigate={handleLinkClick} />

      <main id="main-content" className="flex-1">
        <div id="section-content" key={route} className="section-enter scroll-mt-0">
          {route === '/' && (
            <>
              <Hero />
              <HomeSections onNavigate={handleLinkClick} />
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
        </div>
      </main>

      <Footer />

      <ProfessorChat onNavigate={handleLinkClick} />
    </div>
  );
}
