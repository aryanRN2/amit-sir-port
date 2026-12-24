import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowDown, Landmark, Mail } from 'lucide-react';
import type { PageRoute } from '../App';
import { EDITED_BOOKS, EDITORIAL_ROLES, PEER_REVIEW_SUMMARY } from '../data/booksAndEditorial';
import { ADMIN_AND_ADVISORY, AWARDS, MEMBERSHIPS, THESIS_SUPERVISION } from '../data/career';
import { PROFILE } from '../data/profile';
import { BIBLIOMETRICS } from '../data/publications';
import { RESEARCH_PILLARS, RESEARCH_PROJECTS, SENSOR_MISSIONS } from '../data/research';
import { COURSES_TAUGHT } from '../data/teaching';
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
  '/ai': 'thinking',
};

const ROUTE_FORM: Record<PageRoute, ParticleForm> = {
  '/': 'bust',
  '/research': 'research',
  '/projects': 'projects',
  '/publications': 'publications',
  '/teaching': 'teaching',
  '/awards': 'awards',
  '/contact': 'contact',
  '/ai': 'bust',
};

const ROUTE_SCROLL_LABEL: Record<PageRoute, string> = {
  '/': 'Scroll',
  '/research': 'Research',
  '/projects': 'Projects',
  '/publications': 'Publications',
  '/teaching': 'Teaching',
  '/awards': 'Awards',
  '/contact': 'Contact',
  '/ai': 'AI Assistant',
};

const NAV_ITEMS: { path: PageRoute; label: string; state: ParticleAgentState }[] = [
  { path: '/research', label: 'Research', state: 'research' },
  { path: '/projects', label: 'Projects', state: 'analyse' },
  { path: '/publications', label: 'Publications', state: 'review' },
  { path: '/teaching', label: 'Teaching', state: 'speaking' },
  { path: '/awards', label: 'Awards', state: 'halo' },
  { path: '/contact', label: 'Contact', state: 'listening' },
  { path: '/ai', label: 'AI', state: 'thinking' },
];

interface SectionStageMeta {
  eyebrow: string;
  heading: string;
  description: string;
  subline: string;
  facts: { label: string; value: string; note?: string }[];
}

const activeProjectCount = RESEARCH_PROJECTS.filter((p) => p.status === 'Active / Recent').length;
const completedProjectCount = RESEARCH_PROJECTS.filter((p) => p.status === 'Completed').length;

const SECTION_STAGE_COPY: Partial<Record<PageRoute, SectionStageMeta>> = {
  '/research': {
    eyebrow: 'Research Agenda',
    heading: 'Research & Impact',
    description:
      'Quantifying forest dynamics, urban thermal comfort, and geo-environmental hazard resilience through multi-sensor Earth observation and Geo-AI.',
    subline: 'AVIRIS-NG · L & S-Band SAR · GISAT · LTEO · GEE',
    facts: [
      { label: 'Research Pillars', value: String(RESEARCH_PILLARS.length), note: 'Interdisciplinary tracks' },
      { label: 'Missions & Platforms', value: String(SENSOR_MISSIONS.length), note: 'NASA–ISRO, ESA & MoEFCC' },
      {
        label: 'Study Regions',
        value: 'Global & Pan-India',
        note: 'Himalayas · Central India · Western Ghats · North America · South Asia',
      },
    ],
  },
  '/projects': {
    eyebrow: 'Funded Research',
    heading: 'Projects & Grants',
    description:
      'National R&D initiatives investigating wildfire impacts on carbon sequestration, long-term forest and soil observatories, invasive flora, and airborne SAR.',
    subline: 'ISRO–SAC Ahmedabad · MoEFCC (LTEO / IISc) · DBT · Columbia Water Center',
    facts: [
      { label: 'Funded Research', value: '₹10.2 Cr+', note: 'Across national agencies' },
      {
        label: 'Total Projects',
        value: String(RESEARCH_PROJECTS.length),
        note: `${activeProjectCount} active / recent · ${completedProjectCount} completed`,
      },
      { label: 'Current Grant', value: '2026 – 2029', note: 'ISRO–SAC wildfire project · ₹47.34 Lakh' },
    ],
  },
  '/publications': {
    eyebrow: 'Scholarly Record',
    heading: 'Publications & Books',
    description:
      'Peer-reviewed journal articles, book chapters, and edited volumes appearing in Nature Ecology & Evolution, PNAS, Science Advances, and Elsevier.',
    subline: 'Verified Google Scholar, OpenAlex & DOI records',
    facts: [
      { label: 'Google Scholar', value: '4,760+', note: 'h-index 37 · i10 88 (34 / 85 since 2021)' },
      {
        label: 'OpenAlex Record',
        value: `${BIBLIOMETRICS.totalWorks} works`,
        note: `${BIBLIOMETRICS.journalArticleCount} articles · ${BIBLIOMETRICS.totalCitations.toLocaleString('en-US')} citations`,
      },
      { label: 'Edited Books', value: String(EDITED_BOOKS.length), note: 'Elsevier (2023 & 2025)' },
    ],
  },
  '/teaching': {
    eyebrow: 'Academic Mentorship',
    heading: 'Teaching & Supervision',
    description:
      'Core and applied laboratory courses in Remote Sensing, GIS, and physical geography alongside doctoral supervision and university service.',
    subline: 'Banaras Hindu University · Central University of Jharkhand',
    facts: [
      { label: 'Ph.D.s Awarded', value: String(THESIS_SUPERVISION.length), note: 'Doctoral scholars (2021–2025)' },
      { label: 'Courses & Labs', value: String(COURSES_TAUGHT.length), note: 'Core, applied & dissertation modules' },
      { label: 'Leadership Roles', value: String(ADMIN_AND_ADVISORY.length), note: 'Academic & advisory committees' },
    ],
  },
  '/awards': {
    eyebrow: 'Honors & Service',
    heading: 'Awards & Leadership',
    description:
      'National and international recognition, scientific society leadership, journal editorial boards, and verified peer-review service.',
    subline: 'ISRS · NAGI · USIEF Fulbright-Nehru · Purdue University',
    facts: [
      { label: 'Honors & Fellowships', value: String(AWARDS.length), note: 'P.R. Pisharoty Award (2025)' },
      { label: 'Editorial Boards', value: String(EDITORIAL_ROLES.length), note: 'Scientific Reports, Frontiers & more' },
      {
        label: 'Peer Reviews',
        value: `${PEER_REVIEW_SUMMARY.totalReviews}`,
        note: `${PEER_REVIEW_SUMMARY.totalJournals} journals · ${MEMBERSHIPS.length} societies`,
      },
    ],
  },
  '/contact': {
    eyebrow: 'Inquiries & Collaboration',
    heading: 'Contact',
    description:
      'Open to motivated Ph.D. applicants, M.Sc. dissertation students, visiting scholars, and collaborative Earth observation initiatives.',
    subline: 'Department of Geography · Institute of Science · BHU',
    facts: [
      { label: 'Primary Email', value: PROFILE.primaryEmail, note: 'Banaras Hindu University' },
      { label: 'Location', value: 'Varanasi – 221005', note: 'Uttar Pradesh, India' },
      { label: 'BHU Faculty ID', value: PROFILE.identifiers.facultyId, note: `ORCID ${PROFILE.identifiers.orcid}` },
    ],
  },
};

// Deep crimson red on #FAFAF8 paper
const PARTICLE_COLOR: [number, number, number] = [0.62, 0.09, 0.09];

// Let the particle bust assemble out of dust before revealing flanking text on first load
const TEXT_REVEAL_DELAY_MS = 1150;

export function ParticleStage({ currentRoute, onNavigate }: ParticleStageProps) {
  const isHome = currentRoute === '/';
  const sectionMeta = SECTION_STAGE_COPY[currentRoute];
  const [hoveredState, setHoveredState] = useState<ParticleAgentState | null>(null);
  const [textVisible, setTextVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !isHome || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const pointerRef = useRef<PointerState>({ x: 0, y: 0, on: false });
  const scrollScatterRef = useRef(0);

  useEffect(() => {
    const updateScatter = () => {
      const span = Math.max(260, window.innerHeight * 0.72);
      scrollScatterRef.current = Math.min(1, Math.max(0, window.scrollY / span));
    };
    updateScatter();
    window.addEventListener('scroll', updateScatter, { passive: true });
    return () => window.removeEventListener('scroll', updateScatter);
  }, []);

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
  const navItems = [
    { path: '/' as PageRoute, label: 'Overview', state: 'idle' as ParticleAgentState },
    ...NAV_ITEMS,
  ];

  const revealClass = (delayClass: string) =>
    `transition-[opacity,transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${delayClass} ${
      textVisible
        ? 'translate-y-0 opacity-100 blur-0 pointer-events-auto'
        : 'translate-y-3 opacity-0 blur-[10px] pointer-events-none'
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
        pointerRef.current = {
          x: event.clientX,
          y: event.clientY,
          on: resting && scrollScatterRef.current < 0.15,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current = { ...pointerRef.current, on: false };
      }}
    >
      {/* Fixed full-viewport Particle Agent — forms bust/logo at top, scatters into drifting dust on scroll */}
      <ParticleAgent
        state={activeState}
        form={activeForm}
        transparent
        color={PARTICLE_COLOR}
        opacity={0.82}
        pointerRef={pointerRef}
        scrollScatterRef={scrollScatterRef}
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-25 sm:opacity-35 lg:opacity-100"
      />

      {/* Stable flanking editorial layout — updates cleanly to match the active section */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-4 py-10 sm:px-8 sm:py-12">
        <div
          key={currentRoute}
          className="stage-blur-enter grid flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left Side — Professor identity on Overview; section-specific context on other pages */}
          <div className={`min-w-0 lg:col-span-4 ${revealClass('delay-0')}`}>
            {sectionMeta ? (
              <>
                <p className="label-mono" style={{ letterSpacing: '0.05em' }}>
                  {sectionMeta.eyebrow}
                </p>
                <h1
                  className="mt-3 font-light text-[var(--ink)]"
                  style={{
                    fontSize: 'clamp(32px, 3.1vw, 44px)',
                    lineHeight: 1.08,
                    letterSpacing: '-0.035em',
                  }}
                >
                  {sectionMeta.heading}
                </h1>
                <p className="mt-4 max-w-[36ch] text-[15px] font-light leading-[1.6] text-[var(--ink)] sm:text-[16px]">
                  {sectionMeta.description}
                </p>
                <p className="mt-4 font-mono text-[12px] leading-[1.55] text-[var(--muted)]">
                  {sectionMeta.subline}
                </p>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>

          {/* Center — open space framing the morphing particle figure */}
          <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />

          {/* Right Side — Portrait & profile links on Overview; crisp section metrics elsewhere */}
          <div
            className={`flex min-w-0 flex-col gap-5 lg:col-span-4 lg:items-end lg:text-right ${revealClass(
              'delay-150'
            )}`}
          >
            {sectionMeta ? (
              <dl className="w-full max-w-[300px] divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
                {sectionMeta.facts.map((fact) => {
                  const isEmail = currentRoute === '/contact' && fact.label === 'Primary Email';
                  return (
                    <div key={fact.label} className="py-3.5">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-[20px] font-light tabular-nums tracking-[-0.02em] text-[var(--ink)]">
                        {isEmail ? (
                          <a
                            href={`mailto:${fact.value}`}
                            className="link-editorial text-[17px] font-normal"
                          >
                            {fact.value}
                          </a>
                        ) : (
                          fact.value
                        )}
                      </dd>
                      {fact.note && (
                        <p className="mt-0.5 text-[13px] text-[var(--muted)]">{fact.note}</p>
                      )}
                    </div>
                  );
                })}
              </dl>
            ) : (
              <>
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
              </>
            )}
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
              const isAi = item.path === '/ai';
              return (
                <span key={item.path} className="inline-flex items-center gap-3 sm:gap-4">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[var(--rule)]">
                      ·
                    </span>
                  )}
                  <a
                    href={item.path === '/' ? '#top' : isAi ? '/ai' : `#${item.path.slice(1)}`}
                    onClick={onNavigate(item.path)}
                    onMouseEnter={() => {
                      if (isBustMode) setHoveredState(item.state);
                    }}
                    onFocus={() => {
                      if (isBustMode) setHoveredState(item.state);
                    }}
                    onBlur={() => setHoveredState(null)}
                    aria-current={active ? 'page' : undefined}
                    className={
                      isAi
                        ? 'inline-flex min-h-[40px] items-center transition-opacity hover:opacity-75 focus-visible:underline focus-visible:decoration-[var(--accent)] focus-visible:underline-offset-4'
                        : `inline-flex min-h-[40px] items-center transition-colors ${
                            active
                              ? 'text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4'
                              : 'text-[var(--muted)] hover:text-[var(--accent)] hover:underline hover:decoration-[var(--accent)] hover:underline-offset-4 focus-visible:text-[var(--accent)] focus-visible:underline focus-visible:underline-offset-4'
                          }`
                    }
                  >
                    <span className={isAi ? 'ai-nav-shine' : undefined}>{item.label}</span>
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
