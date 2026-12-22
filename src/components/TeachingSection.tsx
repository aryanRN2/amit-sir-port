import type { MouseEvent } from 'react';
import type { PageRoute } from '../App';
import { ADMIN_AND_ADVISORY, THESIS_SUPERVISION } from '../data/career';
import { COURSES_TAUGHT, PROSPECTIVE_RESEARCH_THEMES } from '../data/teaching';
import { OrgLogo } from './OrgLogo';

interface TeachingSectionProps {
  onNavigate: (path: PageRoute) => (e: MouseEvent<HTMLAnchorElement>) => void;
}

export function TeachingSection({ onNavigate }: TeachingSectionProps) {
  return (
    <section id="teaching" className="scroll-mt-20 border-b border-[var(--rule)] py-14 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <p className="label-mono">Mentorship, Courses &amp; Governance</p>
        <h2 className="mt-3 text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
          Teaching, Doctoral Supervision &amp; Administration
        </h2>

        <div className="mt-12 border-t border-[var(--rule)] pt-10">
          <h3 className="label-mono mb-6">Courses Taught at BHU</h3>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {COURSES_TAUGHT.map((course, idx) => (
              <li
                key={course.title}
                className={`border-t border-[var(--rule)] pt-4 ${
                  idx === COURSES_TAUGHT.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <span className="font-mono text-[13px] uppercase tracking-[0.05em] text-[var(--muted)]">
                  {course.category}
                </span>
                <h4 className="mt-1.5 text-[17px] font-medium text-[var(--ink)]">
                  {course.title}
                </h4>
                <p className="mt-1.5 max-w-[60ch] text-[15px] font-light leading-[1.6] text-[var(--muted)]">
                  {course.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-[var(--rule)] pt-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <h3 className="label-mono mb-6">
              Awarded Doctoral (Ph.D.) Theses ({THESIS_SUPERVISION.length})
            </h3>
            {/* Stacked mobile list (zero horizontal scrolling on phones) */}
            <ol className="divide-y divide-[var(--rule)] border-y border-[var(--rule)] md:hidden">
              {THESIS_SUPERVISION.map((t) => (
                <li key={`${t.name}-${t.year}-m`} className="py-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[16px] font-medium text-[var(--ink)]">{t.name}</span>
                    <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--muted)]">{t.year}</span>
                  </div>
                  <p className="mt-2 text-[15px] font-light leading-[1.55] text-[var(--ink)]">{t.title}</p>
                  <div className="mt-2.5 flex items-start gap-2.5 text-[14px] font-normal text-[var(--muted)]">
                    <span className="mt-0.5 shrink-0">
                      <OrgLogo name={t.institution} size="sm" />
                    </span>
                    <span>{t.institution}</span>
                  </div>
                </li>
              ))}
            </ol>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block" role="region" aria-label="Doctoral theses table" tabIndex={0}>
              <table className="w-full min-w-[540px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--rule)]">
                    <th className="label-mono py-3 pr-4">Scholar</th>
                    <th className="label-mono py-3 pr-4">Title</th>
                    <th className="label-mono py-3 pr-4">Year</th>
                    <th className="label-mono py-3">Institution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--rule)]">
                  {THESIS_SUPERVISION.map((t) => (
                    <tr key={`${t.name}-${t.year}`}>
                      <td className="whitespace-nowrap py-4 pr-4 align-top text-[15px] font-medium text-[var(--ink)]">
                        {t.name}
                      </td>
                      <td className="py-4 pr-4 align-top text-[15px] font-light leading-[1.55] text-[var(--ink)]">
                        {t.title}
                      </td>
                      <td className="whitespace-nowrap py-4 pr-4 align-top font-mono text-[13px] tabular-nums text-[var(--muted)]">
                        {t.year}
                      </td>
                      <td className="py-4 align-top text-[15px] font-normal text-[var(--muted)]">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 shrink-0">
                            <OrgLogo name={t.institution} size="sm" />
                          </span>
                          <span>{t.institution}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-[var(--rule)] lg:pl-10">
            <h3 className="label-mono mb-6">Prospective Ph.D. &amp; Postdoc Themes</h3>
            <ul className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
              {PROSPECTIVE_RESEARCH_THEMES.map((theme) => (
                <li key={theme} className="py-3.5 text-[15px] font-light leading-[1.55] text-[var(--ink)]">
                  {theme}
                </li>
              ))}
            </ul>
            <a
              href="/contact"
              onClick={onNavigate('/contact')}
              className="link-editorial mt-4 inline-flex min-h-[44px] items-center text-[15px] font-normal"
            >
              Inquire about supervision
            </a>
          </div>
        </div>

        <div className="mt-16 border-t border-[var(--rule)] pt-12">
          <h3 className="label-mono mb-6">Administrative &amp; External Advisory Roles</h3>
          <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {ADMIN_AND_ADVISORY.map((item) => (
              <li
                key={`${item.role}-${item.organization}`}
                className="border-b border-[var(--rule)] py-4"
              >
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h4 className="text-[17px] font-medium text-[var(--ink)]">
                    {item.role}
                  </h4>
                  {item.period && (
                    <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--muted)]">
                      {item.period}
                    </span>
                  )}
                </div>
                <p className="mt-1 flex items-start gap-2 text-[15px] font-normal text-[var(--muted)] sm:items-center">
                  <span className="mt-0.5 shrink-0 sm:mt-0">
                    <OrgLogo name={item.organization} size="sm" />
                  </span>
                  <span className="min-w-0">{item.organization}</span>
                </p>
                {item.details && (
                  <p className="mt-1 text-[15px] font-light leading-[1.55] text-[var(--muted)]">
                    {item.details}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
