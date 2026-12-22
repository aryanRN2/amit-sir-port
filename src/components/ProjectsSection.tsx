import { useMemo, useState } from 'react';
import { FolderKanban } from 'lucide-react';
import { RESEARCH_PROJECTS } from '../data/research';
import type { FundingAgencyKey } from '../types';

const AGENCY_FILTERS: { key: 'ALL' | FundingAgencyKey; label: string }[] = [
  { key: 'ALL', label: 'All Agencies' },
  { key: 'ISRO', label: 'ISRO (SAC)' },
  { key: 'MoEFCC', label: 'MoEFCC (LTEO)' },
  { key: 'DBT', label: 'DBT' },
];

const BADGE_STYLES: Record<FundingAgencyKey, string> = {
  ISRO: 'bg-sky-50 text-sky-800 ring-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-800/70',
  MoEFCC:
    'bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800/70',
  DBT: 'bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/70',
  International:
    'bg-violet-50 text-violet-800 ring-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:ring-violet-800/70',
  Other: 'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
};

export function ProjectsSection() {
  const [selectedAgency, setSelectedAgency] = useState<'ALL' | FundingAgencyKey>('ALL');

  const filtered = useMemo(() => {
    if (selectedAgency === 'ALL') return RESEARCH_PROJECTS;
    return RESEARCH_PROJECTS.filter((p) => p.agencyKey === selectedAgency);
  }, [selectedAgency]);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0c121a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-forest-700 uppercase dark:text-forest-400">
              Sponsored R&amp;D Portfolio
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Funded Research Projects
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
              National and multi-institutional grants verified from ORCID, spanning airborne hyperspectral/SAR campaigns, bioresource mapping, and pan-India ecological observatories.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by funding agency">
            {AGENCY_FILTERS.map((item) => {
              const active = selectedAgency === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedAgency(item.key)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-forest-700 text-white shadow-xs dark:bg-forest-500 dark:text-slate-950'
                      : 'border border-slate-200 bg-stone-50 text-slate-700 hover:border-forest-500 hover:text-forest-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-forest-400'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="flex flex-col rounded-2xl border border-slate-200/90 bg-stone-50/70 p-5 transition-all hover:border-forest-500/60 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#0f1621] dark:hover:border-forest-500/50"
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${BADGE_STYLES[project.agencyKey]}`}
                >
                  {project.agencyKey}
                </span>
                <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {project.period}
                </span>
              </div>

              <h3 className="mt-3.5 text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">
                {project.title}
              </h3>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-forest-800 dark:text-forest-300">
                  {project.agency}
                </p>
                {project.amount && (
                  <span className="rounded-md bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-800 ring-1 ring-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/60">
                    {project.amount}
                  </span>
                )}
              </div>

              <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-col gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white px-2 py-0.5 text-[10px] font-medium text-slate-600 ring-1 ring-slate-200/80 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-end">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    <FolderKanban className="h-3 w-3" aria-hidden="true" />
                    {project.status}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
