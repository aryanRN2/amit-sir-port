import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowDown, Landmark, Mail } from 'lucide-react';
import type { PageRoute } from '../App';
import { PROFILE } from '../data/profile';
import { GoogleScholarIcon, OrcidIcon, ResearchGateIcon } from './ProfileIcons';
import {
  ParticleAgent,
  type ParticleAgentState,
  type ParticleForm,
  type PointerState,
} from './ui/particle-agent';

interface ParticleStageProps {
  currentRoute: PageRoute;
  onNavigate: (path: PageRoute, opts?: { scrollToContent?: boolean }) => (e: MouseEvent<HTMLAnchorElement>) => void;
}

const ROUTE_STATE: Record<PageRoute, ParticleAgentState> = {
  '/': 'idle',
  '/research': 'research',
  '/projects': 'analyse',
  '/publications': 'review',
  '/teaching': 'speaking',
  '/awards': 'halo',
  '/contact': 'listening',
};

const ROUTE_FORM: Record<PageRoute, ParticleForm> = {
  '/': 'bust',
  '/research': 'research',
  '/projects': 'projects',
  '/publications': 'publications',
  '/teaching': 'teaching',
  '/awards': 'awards',
  '/contact': 'contact',
};

const ROUTE_SCROLL_LABEL: Record<PageRoute, string> = {
  '/': 'Scroll',
  '/research': 'Research',
  '/projects': 'Projects',
  '/publications': 'Publications',
  '/teaching': 'Teaching',
  '/awards': 'Awards',
  '/contact': 'Contact',
};

const NAV_ITEMS: { path: PageRoute; label: string; state: ParticleAgentState }[] = [
  { path: '/research', label: 'Research', state: 'research' },
  { path: '/projects', label: 'Projects', state: 'analyse' },
  { path: '/publications', label: 'Publications', state: 'review' },
  { path: '/teaching', label: 'Teaching', state: 'speaking' },
  { path: '/awards', label: 'Awards', state: 'halo' },
  { path: '/contact', label: 'Contact', state: 'listening' },
];

// Deep forest slate matching the editorial #24574F palette on #FAFAF8 paper
const PARTICLE_COLOR: [number, number, number] = [0.09, 0.25, 0.22];

// Let the particle bust assemble out of dust before revealing flanking text on first load
const TEXT_REVEAL_DELAY_MS = 1150;

export function ParticleStage({ currentRoute, onNavigate }: ParticleStageProps) {
  const isHome = currentRoute === '/';
  const [hoveredState, setHoveredState] = useState<ParticleAgentState | null>(null);
  const [textVisible, setTextVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !isHome || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const pointerRef = useRef<PointerState>({ x: 0, y: 0, on: false });

  useEffect(() => {
    if (textVisible) return;
    const timer = window.setTimeout(() => {
      setTextVisible(true);
    }, TEXT_REVEAL_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [textVisible]);

  const activeForm = ROUTE_FORM[currentRoute];
  const isBustMode = activeForm === 'bust';
  const activeState = isBustMode ? (hoveredState ?? ROUTE_STATE[currentRoute]) : 'idle';
  const resting = activeState === 'idle';
  const navItems = isHome
    ? NAV_ITEMS
    : [{ path: '/' as PageRoute, label: 'Overview', state: 'idle' as ParticleAgentState }, ...NAV_ITEMS];

  const revealClass = (delayClass: string) =>
    `transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${delayClass} ${
      textVisible
        ? 'translate-y-0 opacity-100 pointer-events-auto'
        : 'translate-y-3 opacity-0 pointer-events-none'
    }`;

  const scrollToContent = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('section-content');
    if (!target) return;
    e.preventDefault();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden border-b border-[var(--rule)]"
      onPointerMove={(event) => {
        if (event.pointerType === 'touch') return;
        pointerRef.current = { x: event.clientX, y: event.clientY, on: resting };
      }}
      onPointerLeave={() => {
        pointerRef.current = { ...pointerRef.current, on: false };
      }}
    >
      {/* Stationary full-screen Particle Agent — hover previews on the bust; click morphs dots into the section logo */}
      <ParticleAgent
        state={activeState}
        form={activeForm}
        transparent
        color={PARTICLE_COLOR}
        opacity={0.82}
        pointerRef={pointerRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25 sm:opacity-35 lg:opacity-100"
      />

      {/* Stable flanking editorial layout — never shifts or disappears when switching sections */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-4 py-10 sm:px-8 sm:py-12">
        <div className="grid flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Side — Name, Role, Statement & Primary CTA */}
          <div className={`min-w-0 lg:col-span-4 ${revealClass('delay-0')}`}>
            <p className="label-mono" style={{ letterSpacing: '0.05em' }}>
              Institute of Science · BHU
            </p>
            <h1
              className="mt-3 font-light text-[var(--ink)] lg:whitespace-nowrap"
              style={{
                fontSize: 'clamp(34px, 3.3vw, 48px)',
                lineHeight: 1.05,
                letterSpacing: '-0.035em',
              }}
            >
              {PROFILE.honorific} {PROFILE.name}
            </h1>

            <p className="mt-3 text-[16px] font-normal leading-[1.45] tracking-[-0.01em] text-[var(--muted)] sm:text-[18px]">
              Professor of Geography,{' '}
              <a
                href="https://www.bhu.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial text-[var(--muted)] hover:text-[var(--accent)]"
              >
                Banaras Hindu University
              </a>
            </p>

            <p className="mt-4 max-w-[36ch] text-[15px] font-light leading-[1.6] text-[var(--ink)] sm:text-[16px]">
              {PROFILE.tagline}
            </p>
          </div>

          {/* Center — open space framing the morphing particle figure */}
          <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />

          {/* Right Side — Portrait, Credentials & Icon Profile Links */}
          <div
            className={`flex min-w-0 flex-col gap-5 lg:col-span-4 lg:items-end lg:text-right ${revealClass(
              'delay-150'
            )}`}
          >
            <div className="flex items-center gap-4 lg:flex-row-reverse">
              <img
                src={PROFILE.photoUrl}
                alt="Portrait of Prof. Amit Kumar"
                className="block aspect-[4/5] w-[72px] shrink-0 object-cover object-top sm:w-[82px]"
              />
              <div className="min-w-0 text-[14px] leading-[1.6] text-[var(--muted)]">
                <p className="text-[var(--ink)]">Varanasi, India</p>
                <p>
                  <a
                    href="https://www.usief.org.in/scholar-profile/scholarprofiledetails.aspx?fellowid=12904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-editorial text-[var(--muted)] hover:text-[var(--accent)]"
                  >
                    Fulbright-Nehru Fellow
                  </a>
                </p>
                <p>
                  <a
                    href="https://www.isrs-india.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-editorial text-[var(--muted)] hover:text-[var(--accent)]"
                  >
                    President, ISRS Varanasi
                  </a>
                </p>
              </div>
            </div>

            <nav
              aria-label="Profile links"
              className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] font-normal lg:flex-col lg:items-end lg:gap-y-0"
            >
              <a
                href="https://scholar.google.com/citations?user=qR0tCrIAAAAJ"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial inline-flex min-h-[40px] items-center gap-1.5 lg:flex-row-reverse"
              >
                <GoogleScholarIcon />
                <span>Google Scholar</span>
              </a>
              <a
                href={`https://orcid.org/${PROFILE.identifiers.orcid}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial inline-flex min-h-[40px] items-center gap-1.5 lg:flex-row-reverse"
              >
                <OrcidIcon />
                <span>ORCID</span>
              </a>
              <a
                href="https://www.researchgate.net/profile/Amit-Kumar-538/research"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial inline-flex min-h-[40px] items-center gap-1.5 lg:flex-row-reverse"
              >
                <ResearchGateIcon />
                <span>ResearchGate</span>
              </a>
              <a
                href="https://www.bhu.ac.in/site/FacultyProfile/1_152?FA001449"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial inline-flex min-h-[40px] items-center gap-1.5 lg:flex-row-reverse"
              >
                <Landmark className="h-[15px] w-[15px] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>BHU Profile</span>
              </a>
              <a
                href={`mailto:${PROFILE.primaryEmail}`}
                className="link-editorial inline-flex min-h-[40px] items-center gap-1.5 lg:flex-row-reverse"
              >
                <Mail className="h-[15px] w-[15px] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>Email</span>
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom-center dot-separated section switcher + quiet scroll cue */}
        <div className={`mt-8 flex flex-col items-center gap-2 ${revealClass('delay-300')}`}>
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredState(null)}
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[13px] tracking-[0.02em] sm:gap-x-4"
          >
            {navItems.map((item, idx) => {
              const active = currentRoute === item.path;
              return (
                <span key={item.path} className="inline-flex items-center gap-3 sm:gap-4">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[var(--rule)]">
                      ·
                    </span>
                  )}
                  <a
                    href={item.path === '/' ? '#top' : `#${item.path.slice(1)}`}
                    onClick={onNavigate(item.path)}
                    onMouseEnter={() => {
                      if (isBustMode) setHoveredState(item.state);
                    }}
                    onFocus={() => {
                      if (isBustMode) setHoveredState(item.state);
                    }}
                    onBlur={() => setHoveredState(null)}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex min-h-[40px] items-center transition-colors ${
                      active
                        ? 'text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4'
                        : 'text-[var(--muted)] hover:text-[var(--accent)] hover:underline hover:decoration-[var(--accent)] hover:underline-offset-4 focus-visible:text-[var(--accent)] focus-visible:underline focus-visible:underline-offset-4'
                    }`}
                  >
                    {item.label}
                  </a>
                </span>
              );
            })}
          </nav>

          <a
            href="#section-content"
            onClick={scrollToContent}
            className={`inline-flex min-h-[36px] items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.06em] transition-colors ${
              isHome
                ? 'text-[var(--muted)] hover:text-[var(--accent)]'
                : 'text-[var(--accent)] hover:opacity-80'
            }`}
          >
            <span>{ROUTE_SCROLL_LABEL[currentRoute]}</span>
            <ArrowDown className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
