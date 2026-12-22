import { BookOpenCheck, GraduationCap, ShieldCheck } from 'lucide-react';
import { ADMIN_AND_ADVISORY, THESIS_SUPERVISION } from '../data/career';
import { COURSES_TAUGHT, PROSPECTIVE_RESEARCH_THEMES } from '../data/teaching';

export function TeachingSection() {
  return (
    <section
      id="teaching"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-forest-700 uppercase dark:text-forest-400">
            Mentorship, Courses &amp; Governance
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl dark:text-white">
            Teaching, Doctoral Supervision &amp; Administration
          </h2>
        </div>

        {/* Courses Grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES_TAUGHT.map((course, idx) => (
            <article
              key={course.title}
              className={`rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#0f1621] ${
                idx === COURSES_TAUGHT.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <BookOpenCheck className="h-4 w-4 text-forest-700 dark:text-forest-400" aria-hidden="true" />
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 uppercase dark:bg-slate-800 dark:text-slate-300">
                  {course.category}
                </span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                {course.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {course.description}
              </p>
            </article>
          ))}
        </div>

        {/* PhD Supervision Table + Prospective Themes */}
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-[#0f1621]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-forest-700 dark:text-forest-400" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
                  Awarded Doctoral (Ph.D.) Theses
                </h3>
              </div>
              <span className="rounded-full bg-forest-50 px-2.5 py-0.5 font-mono text-xs font-bold text-forest-800 dark:bg-forest-950 dark:text-forest-300">
                {THESIS_SUPERVISION.length} Ph.D. Awarded
              </span>
            </div>

            <div className="mt-5 overflow-x-auto" role="region" aria-label="Doctoral theses table" tabIndex={0}>
              <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2.5 pr-4">Scholar</th>
                    <th className="py-2.5 pr-4">Thesis Title</th>
                    <th className="py-2.5 pr-4">Year</th>
                    <th className="py-2.5">Institution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {THESIS_SUPERVISION.map((t) => (
                    <tr key={`${t.name}-${t.year}`}>
                      <td className="py-3 pr-4 align-top font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                        {t.name}
                      </td>
                      <td className="py-3 pr-4 align-top leading-relaxed text-slate-700 dark:text-slate-300">
                        {t.title}
                      </td>
                      <td className="py-3 pr-4 align-top font-mono font-semibold text-forest-700 dark:text-forest-400 whitespace-nowrap">
                        {t.year}
                      </td>
                      <td className="py-3 align-top text-slate-500 dark:text-slate-400">
                        {t.institution}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-forest-200/80 bg-forest-50/70 p-6 dark:border-forest-900/70 dark:bg-forest-950/30">
              <h3 className="font-serif text-lg font-semibold text-forest-950 dark:text-forest-100">
                Prospective Ph.D. &amp; Postdoc Themes
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-forest-900/90 dark:text-forest-200/90">
                {PROSPECTIVE_RESEARCH_THEMES.map((theme) => (
                  <li key={theme} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-600 dark:bg-forest-400" aria-hidden="true" />
                    <span>{theme}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center rounded-lg bg-forest-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-800 dark:bg-forest-500 dark:text-slate-950 dark:hover:bg-forest-400"
              >
                Inquire About Supervision
              </a>
            </div>
          </div>
        </div>

        {/* Administrative & Advisory Roles */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-[#0f1621]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-forest-700 dark:text-forest-400" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
              Administrative &amp; External Advisory Roles
            </h3>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {ADMIN_AND_ADVISORY.map((item) => (
              <div
                key={`${item.role}-${item.organization}`}
                className="rounded-xl border border-slate-200/80 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
              >
                {item.period && (
                  <span className="font-mono text-[11px] font-semibold text-forest-700 dark:text-forest-400">
                    {item.period}
                  </span>
                )}
                <h4 className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {item.role}
                </h4>
                <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {item.organization}
                </p>
                {item.details && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
