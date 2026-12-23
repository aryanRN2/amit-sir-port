import type { MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { PageRoute } from '../App';
import { EDITED_BOOKS } from '../data/booksAndEditorial';
import { APPOINTMENTS, EDUCATION } from '../data/career';
import {
  HOME_RESEARCH_FOCUS,
  RECENT_MILESTONES,
  SELECTED_PUBLICATIONS,
} from '../data/home';
import { PROFILE } from '../data/profile';
import { OrgLogo } from './OrgLogo';
import { BOOK_COVER_BY_ISBN, PublicationCover } from './PublicationCover';

interface HomeSectionsProps {
  onNavigate: (path: PageRoute) => (e: MouseEvent<HTMLAnchorElement>) => void;
}

export function HomeSections({ onNavigate }: HomeSectionsProps) {
  return (
    <>
      {/* Research Focus — crisp scannable 2×2 titles */}
      <section aria-labelledby="research-focus-heading" className="border-b border-[var(--rule)] py-12 sm:py-14">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id="research-focus-heading"
              className="text-[24px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[28px]"
            >
              Research Focus
            </h2>
            <a
              href="#research"
              onClick={onNavigate('/research')}
              className="link-editorial inline-flex min-h-[44px] items-center gap-1.5 text-[15px]"
            >
              <span>Research</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {HOME_RESEARCH_FOCUS.map((pillar) => (
              <li
                key={pillar.id}
                className="border-t border-[var(--rule)] py-4 text-[17px] font-normal text-[var(--ink)]"
              >
                {pillar.title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Selected Publications — top 3 papers + 2 books */}
      <section aria-labelledby="selected-publications-heading" className="border-b border-[var(--rule)] py-12 sm:py-14">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id="selected-publications-heading"
              className="text-[24px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[28px]"
            >
              Selected Publications
            </h2>
            <a
              href="#publications"
              onClick={onNavigate('/publications')}
              className="link-editorial inline-flex min-h-[44px] items-center gap-1.5 text-[15px]"
            >
              <span>All publications</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <ol className="mt-5 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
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
                  <p className="mt-1 text-[14px] text-[var(--muted)]">
                    <em className="italic">{pub.journal}</em>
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

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--rule)] pt-6 md:grid-cols-2">
            {EDITED_BOOKS.map((book) => {
              const yearOnly = book.year.replace(/[^0-9]/g, '') || book.year;
              return (
                <div key={book.isbnPrint} className="flex items-start gap-4">
                  <a
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 transition-opacity hover:opacity-85"
                  >
                    <PublicationCover
                      src={BOOK_COVER_BY_ISBN[book.isbnPrint]}
                      alt={`Cover of ${book.title}`}
                      type="book"
                      size="md"
                    />
                  </a>
                  <div className="min-w-0">
                    <a
                      href={book.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-baseline gap-1 text-[16px] font-normal leading-[1.4] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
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
                    <p className="mt-1 font-mono text-[13px] tabular-nums text-[var(--muted)]">
                      {book.publisher} · {yearOnly}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Grants & Recent Highlights */}
      <section aria-labelledby="grants-milestones-heading" className="border-b border-[var(--rule)] py-12 sm:py-14">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
          <h2 id="grants-milestones-heading" className="sr-only">
            Key Grants and Recent Highlights
          </h2>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="text-[22px] font-light leading-[1.2] tracking-[-0.02em] text-[var(--ink)] sm:text-[26px]">
                  Key Grants
                </h3>
                <a
                  href="#projects"
                  onClick={onNavigate('/projects')}
                  className="link-editorial inline-flex min-h-[44px] items-center gap-1.5 text-[15px]"
                >
                  <span>Projects</span>
                  <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>

              <ul className="mt-4 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                <li className="flex items-baseline justify-between gap-4 py-3.5">
                  <span className="min-w-0 text-[16px] text-[var(--ink)]">
                    Wildfire Impacts &amp; Carbon Sequestration
                    <span className="ml-2 font-mono text-[12px] text-[var(--accent)]">Active</span>
                  </span>
                  <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--muted)]">
                    ₹47.34 L
                  </span>
                </li>
                <li className="flex items-baseline justify-between gap-4 py-3.5">
                  <span className="min-w-0 text-[16px] text-[var(--ink)]">
                    Long-Term Ecological Observatories (LTEO)
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-mono text-[13px] tabular-nums text-[var(--muted)]">
                    ₹374 L + ₹319 L
                  </span>
                </li>
                <li className="flex items-baseline justify-between gap-4 py-3.5">
                  <span className="min-w-0 text-[16px] text-[var(--ink)]">
                    Plant Resources Mapping, Madhya Pradesh
                  </span>
                  <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--muted)]">
                    ₹212.26 L
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="text-[22px] font-light leading-[1.2] tracking-[-0.02em] text-[var(--ink)] sm:text-[26px]">
                  Highlights
                </h3>
                <a
                  href="#awards"
                  onClick={onNavigate('/awards')}
                  className="link-editorial inline-flex min-h-[44px] items-center gap-1.5 text-[15px]"
                >
                  <span>Awards</span>
                  <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>

              <ol className="mt-4 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                {RECENT_MILESTONES.map((item) => (
                  <li key={item.year} className="grid grid-cols-[52px_minmax(0,1fr)] gap-4 py-3.5">
                    <span className="font-mono text-[13px] tabular-nums text-[var(--accent)]">
                      {item.year}
                    </span>
                    <span className="text-[16px] font-normal text-[var(--ink)]">
                      {item.summary}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Appointments & Education — compact two-column career summary */}
      <section aria-labelledby="career-education-heading" className="border-b border-[var(--rule)] py-12 sm:py-14">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
          <h2 id="career-education-heading" className="sr-only">
            Academic Appointments and Education
          </h2>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h3 className="text-[22px] font-light leading-[1.2] tracking-[-0.02em] text-[var(--ink)] sm:text-[26px]">
                Appointments
              </h3>
              <ol className="mt-4 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                {APPOINTMENTS.map((entry) => (
                  <li
                    key={`${entry.period}-${entry.organization}`}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-4"
                  >
                    <span className="font-mono text-[13px] tabular-nums text-[var(--muted)]">
                      {entry.period}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[16px] font-normal text-[var(--ink)]">
                        {entry.role}
                      </p>
                      <p className="mt-0.5 flex items-center gap-2 text-[14px] text-[var(--muted)]">
                        <OrgLogo name={entry.organization} size="sm" />
                        <span className="min-w-0">{entry.organization}</span>
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-[22px] font-light leading-[1.2] tracking-[-0.02em] text-[var(--ink)] sm:text-[26px]">
                Education
              </h3>
              <ol className="mt-4 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                {EDUCATION.map((entry) => (
                  <li
                    key={`${entry.period}-${entry.organization}`}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-4"
                  >
                    <span className="font-mono text-[13px] tabular-nums text-[var(--muted)]">
                      {entry.period}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[16px] font-normal text-[var(--ink)]">
                        {entry.role}
                      </p>
                      <p className="mt-0.5 flex items-center gap-2 text-[14px] text-[var(--muted)]">
                        <OrgLogo name={entry.organization} size="sm" />
                        <span className="min-w-0">
                          {entry.organization}
                          {entry.department ? ` · ${entry.department}` : ''}
                        </span>
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Prospective Scholars — minimal single band */}
      <section
        id="prospective-scholars"
        aria-labelledby="prospective-scholars-heading"
        className="scroll-mt-20 py-12 sm:py-14"
      >
        <div className="mx-auto flex max-w-[1120px] flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <h2
              id="prospective-scholars-heading"
              className="text-[22px] font-light leading-[1.2] tracking-[-0.02em] text-[var(--ink)] sm:text-[26px]"
            >
              Prospective Scholars
            </h2>
            <p className="mt-1.5 text-[15px] font-light text-[var(--muted)]">
              Ph.D. applicants, M.Sc. students, and collaborators welcome.
            </p>
          </div>

          <a
            href={`mailto:${PROFILE.primaryEmail}`}
            className="inline-flex min-h-[44px] shrink-0 items-center bg-[var(--accent)] px-5 py-2.5 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
          >
            {PROFILE.primaryEmail}
          </a>
        </div>
      </section>
    </>
  );
}
