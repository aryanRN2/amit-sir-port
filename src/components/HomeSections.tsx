import type { MouseEvent, ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { PageRoute } from '../App';
import { EDITED_BOOKS } from '../data/booksAndEditorial';
import {
  HOME_LEADERSHIP,
  HOME_RESEARCH_FOCUS,
  RECENT_MILESTONES,
  SELECTED_PUBLICATIONS,
} from '../data/home';
import { PROFILE } from '../data/profile';

interface HomeSectionsProps {
  onNavigate: (path: PageRoute) => (e: MouseEvent<HTMLAnchorElement>) => void;
}

function renderWithItalics(text: string, italicTerms?: string[]): ReactNode {
  if (!italicTerms || italicTerms.length === 0) return text;
  const escaped = italicTerms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${escaped.join('|')})`, 'g');
  const termSet = new Set(italicTerms);

  return text.split(pattern).map((part, idx) =>
    termSet.has(part) ? (
      <em key={`${part}-${idx}`} className="italic">
        {part}
      </em>
    ) : (
      <span key={`${part}-${idx}`}>{part}</span>
    )
  );
}

function highlightAuthor(text: string): ReactNode {
  return text.split(/(Kumar A\.\*?|Amit Kumar)/g).map((part, idx) =>
    part.startsWith('Kumar A.') || part === 'Amit Kumar' ? (
      <span key={idx} className="font-medium text-[var(--ink)]">
        {part}
      </span>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

function shortEditors(editors: string): string {
  const list = editors.split(',').map((name) => name.trim());
  if (list.length <= 2) return editors;
  const amitIndex = list.findIndex((name) => name.includes('Amit Kumar'));
  if (amitIndex === -1) return `${list[0]}, et al.`;
  if (amitIndex === 0) return `${list[0]}, ${list[1]}, et al.`;
  return `${list[0]}, ${list[amitIndex]}, et al.`;
}

export function HomeSections({ onNavigate }: HomeSectionsProps) {
  return (
    <>
      {/* Research Focus — open hairline 2×2 grid */}
      <section aria-labelledby="research-focus-heading" className="border-b border-[var(--rule)] py-14 sm:py-16">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id="research-focus-heading"
              className="text-[26px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[32px]"
            >
              Research Focus
            </h2>
            <a
              href="/research"
              onClick={onNavigate('/research')}
              className="link-editorial inline-flex min-h-[44px] items-center gap-1.5 text-[15px]"
            >
              <span>Research agenda</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
            {HOME_RESEARCH_FOCUS.map((pillar) => (
              <div key={pillar.id} className="border-t border-[var(--rule)] pt-5">
                <h3 className="text-[19px] font-normal leading-[1.35] tracking-[-0.015em] text-[var(--ink)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 max-w-[52ch] text-[15px] font-light leading-[1.6] text-[var(--muted)] sm:text-[16px]">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Publications & Edited Books */}
      <section aria-labelledby="selected-publications-heading" className="border-b border-[var(--rule)] py-14 sm:py-16">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id="selected-publications-heading"
              className="text-[26px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[32px]"
            >
              Selected Publications
            </h2>
            <a
              href="/publications"
              onClick={onNavigate('/publications')}
              className="link-editorial inline-flex min-h-[44px] items-center gap-1.5 text-[15px]"
            >
              <span>All publications</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <ol className="mt-6 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
            {SELECTED_PUBLICATIONS.map((pub) => (
              <li
                key={pub.id}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <div className="min-w-0">
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-baseline gap-1 text-[16px] font-normal leading-[1.45] text-[var(--ink)] transition-colors hover:text-[var(--accent)] sm:text-[17px]"
                  >
                    <span className="underline decoration-[var(--rule)] decoration-1 underline-offset-4 transition-colors group-hover:decoration-[var(--accent)]">
                      {pub.title}
                    </span>
                    <ArrowUpRight
                      className="relative top-[2px] h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                  <p className="mt-1 text-[14px] font-normal leading-[1.5] text-[var(--muted)] sm:text-[15px]">
                    <em className="italic">{pub.journal}</em>
                    {' · '}
                    {highlightAuthor(pub.authors)}
                    {pub.citations && (
                      <>
                        {' · '}
                        <span className="tabular-nums text-[var(--accent)]">{pub.citations}</span>
                      </>
                    )}
                  </p>
                </div>

                <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--muted)]">
                  {pub.year}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--rule)] pt-8 md:grid-cols-2">
            {EDITED_BOOKS.map((book) => {
              const yearOnly = book.year.replace(/[^0-9]/g, '') || book.year;
              return (
                <div key={book.isbnPrint}>
                  <p className="font-mono text-[13px] tabular-nums text-[var(--muted)]">
                    Edited Book · {book.publisher} ({yearOnly})
                  </p>
                  <a
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-1.5 inline-flex items-baseline gap-1 text-[17px] font-normal leading-[1.4] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                  >
                    <span className="underline decoration-[var(--rule)] decoration-1 underline-offset-4 transition-colors group-hover:decoration-[var(--accent)]">
                      {book.title}
                    </span>
                    <ArrowUpRight
                      className="relative top-[2px] h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                  <p className="mt-1 text-[14px] text-[var(--muted)] sm:text-[15px]">
                    {highlightAuthor(shortEditors(book.editors))}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grants & Recent Highlights */}
      <section aria-labelledby="grants-milestones-heading" className="border-b border-[var(--rule)] py-14 sm:py-16">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
          <h2 id="grants-milestones-heading" className="sr-only">
            Key Grants and Recent Highlights
          </h2>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="text-[24px] font-light leading-[1.2] tracking-[-0.02em] text-[var(--ink)] sm:text-[28px]">
                  Key Grants
                </h3>
                <a
                  href="/projects"
                  onClick={onNavigate('/projects')}
                  className="link-editorial inline-flex min-h-[44px] items-center gap-1.5 text-[15px]"
                >
                  <span>All projects</span>
                  <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>

              <ul className="mt-5 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                <li className="flex items-baseline justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-[16px] font-normal leading-[1.4] text-[var(--ink)]">
                      Wildfire Impacts &amp; Carbon Sequestration in Central India
                    </p>
                    <p className="mt-1 text-[14px] text-[var(--muted)]">
                      ISRO–SAC · <span className="text-[var(--accent)]">Active, 2026–2029</span>
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--ink)]">
                    ₹47.34 L
                  </span>
                </li>

                <li className="flex items-baseline justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-[16px] font-normal leading-[1.4] text-[var(--ink)]">
                      Long-Term Ecological Observatories (LTEO)
                    </p>
                    <p className="mt-1 text-[14px] text-[var(--muted)]">
                      MoEFCC &amp; IISc Bengaluru · 2020–2025
                    </p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap font-mono text-[13px] tabular-nums text-[var(--ink)]">
                    ₹374 L + ₹319 L
                  </span>
                </li>

                <li className="flex items-baseline justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-[16px] font-normal leading-[1.4] text-[var(--ink)]">
                      Plant Resources Mapping in Madhya Pradesh
                    </p>
                    <p className="mt-1 text-[14px] text-[var(--muted)]">
                      DBT, Govt. of India · 2017–2022
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--ink)]">
                    ₹212.26 L
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="text-[24px] font-light leading-[1.2] tracking-[-0.02em] text-[var(--ink)] sm:text-[28px]">
                  Recent Highlights
                </h3>
                <a
                  href="/awards"
                  onClick={onNavigate('/awards')}
                  className="link-editorial inline-flex min-h-[44px] items-center gap-1.5 text-[15px]"
                >
                  <span>Awards &amp; service</span>
                  <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>

              <ol className="mt-5 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                {RECENT_MILESTONES.map((item) => (
                  <li key={item.year} className="grid grid-cols-[52px_minmax(0,1fr)] gap-4 py-4">
                    <span className="font-mono text-[13px] tabular-nums text-[var(--accent)]">
                      {item.year}
                    </span>
                    <span className="text-[15px] font-light leading-[1.55] text-[var(--ink)]">
                      {item.summary}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Leadership — compact single strip */}
      <section aria-labelledby="leadership-heading" className="border-b border-[var(--rule)] py-12 sm:py-14">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
          <p id="leadership-heading" className="label-mono mb-5" style={{ letterSpacing: '0.05em' }}>
            Editorial &amp; Society Leadership
          </p>
          <ul className="grid grid-cols-1 gap-x-12 gap-y-3 md:grid-cols-2">
            {HOME_LEADERSHIP.map((item) => (
              <li
                key={item.role}
                className="text-[15px] font-normal leading-[1.6] text-[var(--ink)]"
              >
                {renderWithItalics(item.role, item.italicParts)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prospective Scholars — calm open callout */}
      <section
        id="prospective-scholars"
        aria-labelledby="prospective-scholars-heading"
        className="scroll-mt-20 py-14 sm:py-16"
      >
        <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-4 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="prospective-scholars-heading"
              className="text-[24px] font-light leading-[1.2] tracking-[-0.02em] text-[var(--ink)] sm:text-[28px]"
            >
              Prospective Scholars
            </h2>
            <p className="mt-2.5 max-w-[58ch] text-[15px] font-light leading-[1.65] text-[var(--muted)] sm:text-[16px]">
              Welcoming Ph.D. applicants, M.Sc. dissertation students, and collaborators in Earth observation, urban climatology, forest ecology, and geospatial AI.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={`mailto:${PROFILE.primaryEmail}`}
              className="inline-flex min-h-[44px] items-center bg-[var(--accent)] px-5 py-2.5 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
            >
              {PROFILE.primaryEmail}
            </a>
            <a
              href="/teaching"
              onClick={onNavigate('/teaching')}
              className="link-editorial inline-flex min-h-[44px] items-center gap-1.5 text-[15px]"
            >
              <span>Teaching &amp; supervision</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
