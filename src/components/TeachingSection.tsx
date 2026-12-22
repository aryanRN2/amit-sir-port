import { useState, type MouseEvent } from 'react';
import type { PageRoute } from '../App';
import { ADMIN_AND_ADVISORY, THESIS_SUPERVISION } from '../data/career';
import { COURSES_TAUGHT, PROSPECTIVE_RESEARCH_THEMES } from '../data/teaching';
import type { CourseItem } from '../types';
import { OrgLogo } from './OrgLogo';

interface TeachingSectionProps {
  onNavigate: (path: PageRoute) => (e: MouseEvent<HTMLAnchorElement>) => void;
}

const CORE_COURSES = COURSES_TAUGHT.filter((c) => c.category === 'Core');
const APPLIED_COURSES = COURSES_TAUGHT.filter((c) => c.category === 'Applied & Lab');
const SUPERVISION_COURSES = COURSES_TAUGHT.filter((c) => c.category === 'Supervision');

interface CourseGroupProps {
  heading: string;
  courses: CourseItem[];
  expanded: Set<string>;
  onToggle: (title: string) => void;
}

function CourseGroup({ heading, courses, expanded, onToggle }: CourseGroupProps) {
  return (
    <div>
      <h4 className="label-mono mb-3" style={{ letterSpacing: '0.05em' }}>
        {heading}
      </h4>
      <ul className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
        {courses.map((course, idx) => {
          const isOpen = expanded.has(course.title);
          const panelId = `course-desc-${heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${idx}`;

          return (
            <li key={course.title}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => onToggle(course.title)}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-4 py-3 text-left transition-colors hover:text-[var(--accent)]"
              >
                <span className="text-[17px] font-normal text-[var(--ink)]">
                  {course.title}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center font-mono text-[18px] leading-none text-[var(--muted)]"
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div id={panelId} className="pb-4 pr-8">
                  <p className="max-w-[60ch] text-[15px] font-light leading-[1.6] text-[var(--muted)]">
                    {course.description}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function TeachingSection({ onNavigate }: TeachingSectionProps) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());

  const handleToggle = (title: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  };

  return (
    <section
      id="teaching"
      className="scroll-mt-20 border-b border-[var(--rule)] pb-14 pt-7 sm:pb-24 sm:pt-12"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <h2 className="text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
          Teaching &amp; Supervision
        </h2>

        {/* Courses in two clean collapsible groups */}
        <div id="courses" className="mt-8 scroll-mt-20 border-t border-[var(--rule)] pt-8">
          <h3 className="label-mono mb-6">Courses Taught at BHU</h3>
          <div className="max-w-[720px] space-y-8">
            <CourseGroup
              heading="Core"
              courses={CORE_COURSES}
              expanded={expanded}
              onToggle={handleToggle}
            />
            <CourseGroup
              heading="Applied & Lab"
              courses={APPLIED_COURSES}
              expanded={expanded}
              onToggle={handleToggle}
            />
          </div>
        </div>

        {/* Supervision */}
        <div id="supervision" className="mt-14 scroll-mt-20 border-t border-[var(--rule)] pt-10">
          <h3 className="text-[24px] font-light leading-[1.2] tracking-[-0.02em] text-[var(--ink)] sm:text-[28px]">
            Supervision
          </h3>

          {SUPERVISION_COURSES.length > 0 && (
            <div className="mt-6 max-w-[720px]">
              {SUPERVISION_COURSES.map((course) => (
                <div key={course.title} className="border-y border-[var(--rule)] py-4">
                  <p className="text-[17px] font-medium text-[var(--ink)]">{course.title}</p>
                  <p className="mt-1.5 max-w-[60ch] text-[15px] font-light leading-[1.6] text-[var(--muted)]">
                    {course.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <h4 className="label-mono mb-6">
                Awarded Doctoral (Ph.D.) Theses ({THESIS_SUPERVISION.length})
              </h4>
              {/* Stacked mobile list (zero horizontal scrolling on phones) */}
              <ol className="divide-y divide-[var(--rule)] border-y border-[var(--rule)] md:hidden">
                {THESIS_SUPERVISION.map((t) => (
                  <li key={`${t.name}-${t.year}-m`} className="py-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[16px] font-medium text-[var(--ink)]">{t.name}</span>
                      <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--muted)]">
                        {t.year}
                      </span>
                    </div>
                    <p className="mt-2 text-[15px] font-light leading-[1.55] text-[var(--ink)]">
                      {t.title}
                    </p>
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
              <div
                className="hidden overflow-x-auto md:block"
                role="region"
                aria-label="Doctoral theses table"
                tabIndex={0}
              >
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
              <h4 className="label-mono mb-6">Prospective Ph.D. &amp; Postdoc Themes</h4>
              <ul className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                {PROSPECTIVE_RESEARCH_THEMES.map((theme) => (
                  <li
                    key={theme}
                    className="py-3.5 text-[15px] font-light leading-[1.55] text-[var(--ink)]"
                  >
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
        </div>

        {/* Administration */}
        <div id="administration" className="mt-14 scroll-mt-20 border-t border-[var(--rule)] pt-10">
          <h3 className="text-[24px] font-light leading-[1.2] tracking-[-0.02em] text-[var(--ink)] sm:text-[28px]">
            Administration
          </h3>
          <p className="label-mono mt-2 mb-6">Administrative &amp; External Advisory Roles</p>
          <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {ADMIN_AND_ADVISORY.map((item) => (
              <li
                key={`${item.role}-${item.organization}`}
                className="border-b border-[var(--rule)] py-4"
              >
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h4 className="text-[17px] font-medium text-[var(--ink)]">{item.role}</h4>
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
