import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { APPOINTMENTS, EDUCATION, MEMBERSHIPS } from '../data/career';
import { PROFILE } from '../data/profile';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-forest-700 uppercase dark:text-forest-400">
            Biography &amp; Trajectory
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Academic Profile &amp; Career
          </h2>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Biography + Research Keywords + Memberships */}
          <div className="space-y-8">
            <div className="space-y-4 text-[15.5px] leading-relaxed text-slate-700 dark:text-slate-300">
              {PROFILE.bioParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-widest text-slate-500 uppercase dark:text-slate-400">
                Research Keywords
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#0f1621]">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Global Consortia &amp; Professional Societies
              </h3>
              <ul className="mt-3 divide-y divide-slate-100 text-sm dark:divide-slate-800/80">
                {MEMBERSHIPS.map((m) => (
                  <li key={m.organization} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {m.organization}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-forest-700 dark:text-forest-400">
                      {m.role} · {m.since}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Appointments & Education Timeline */}
          <div className="space-y-10">
            <div>
              <div className="mb-5 flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-forest-700 dark:text-forest-400" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
                  Academic Appointments &amp; Fellowships
                </h3>
              </div>

              <ol className="relative space-y-6 border-l-2 border-slate-200 pl-6 dark:border-slate-800">
                {APPOINTMENTS.map((entry) => (
                  <li key={`${entry.period}-${entry.organization}`} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-stone-50 dark:border-[#090e14] ${
                        entry.current
                          ? 'bg-saffron-500 ring-4 ring-saffron-500/20'
                          : entry.type === 'fellowship'
                            ? 'bg-amber-600 dark:bg-amber-400'
                            : 'bg-forest-700 dark:bg-forest-400'
                      }`}
                    />
                    <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-[#0f1621]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-forest-700 dark:text-forest-400">
                          {entry.period}
                        </span>
                        {entry.current && (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 uppercase dark:bg-amber-950/70 dark:text-amber-300">
                            Current
                          </span>
                        )}
                        {entry.type === 'fellowship' && (
                          <span className="rounded-full bg-forest-50 px-2 py-0.5 text-[10px] font-bold text-forest-800 uppercase dark:bg-forest-950/80 dark:text-forest-300">
                            International Fellowship
                          </span>
                        )}
                      </div>
                      <h4 className="mt-1.5 text-base font-semibold text-slate-900 dark:text-white">
                        {entry.role}
                      </h4>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {entry.organization}
                      </p>
                      {entry.department && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">{entry.department}</p>
                      )}
                      {entry.location && (
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {entry.location}
                        </p>
                      )}
                      {entry.description && (
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {entry.description}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-forest-700 dark:text-forest-400" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
                  Education
                </h3>
              </div>

              <ol className="relative space-y-4 border-l-2 border-slate-200 pl-6 dark:border-slate-800">
                {EDUCATION.map((entry) => (
                  <li key={`${entry.period}-${entry.organization}`} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[30px] top-2 h-3 w-3 rounded-full border-2 border-stone-50 bg-slate-500 dark:border-[#090e14] dark:bg-slate-400"
                    />
                    <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-[#0f1621]">
                      <span className="font-mono text-xs font-semibold text-forest-700 dark:text-forest-400">
                        {entry.period}
                      </span>
                      <h4 className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
                        {entry.role}
                      </h4>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {entry.organization}
                      </p>
                      {entry.department && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {entry.department} · {entry.location}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
