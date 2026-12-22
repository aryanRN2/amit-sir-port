import { useMemo, useState } from 'react';
import { RESEARCH_PROJECTS } from '../data/research';
import type { FundingAgencyKey } from '../types';
import { OrgLogo } from './OrgLogo';

const AGENCY_FILTERS: { key: 'ALL' | FundingAgencyKey; label: string }[] = [
  { key: 'ALL', label: 'All Agencies' },
  { key: 'ISRO', label: 'ISRO (SAC)' },
  { key: 'MoEFCC', label: 'MoEFCC (LTEO)' },
  { key: 'DBT', label: 'DBT' },
];

export function ProjectsSection() {
  const [selectedAgency, setSelectedAgency] = useState<'ALL' | FundingAgencyKey>('ALL');

  const filtered = useMemo(() => {
    if (selectedAgency === 'ALL') return RESEARCH_PROJECTS;
    return RESEARCH_PROJECTS.filter((p) => p.agencyKey === selectedAgency);
  }, [selectedAgency]);

  return (
    <section id="projects" className="scroll-mt-20 border-b border-[var(--rule)] py-14 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="label-mono">Sponsored Research</p>
            <h2 className="mt-3 text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
              Funded Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-6" role="group" aria-label="Filter projects by funding agency">
            {AGENCY_FILTERS.map((item) => {
              const active = selectedAgency === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedAgency(item.key)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center text-[15px] font-normal transition-colors ${
                    active
                      ? 'text-[var(--accent)] underline decoration-[var(--accent)] decoration-1 underline-offset-[6px]'
                      : 'text-[var(--muted)] hover:text-[var(--accent)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <ol className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
          {filtered.map((project) => (
            <li
              key={project.id}
              className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-8"
            >
              <div className="flex flex-row flex-wrap items-baseline justify-between gap-x-4 gap-y-1 md:col-span-3 md:flex-col md:justify-start md:gap-1.5">
                <span className="font-mono text-[13px] font-normal tabular-nums text-[var(--muted)]">
                  {project.period}
                </span>
                <span className="font-mono text-[13px] uppercase tracking-[0.04em] text-[var(--muted)]">
                  {project.agencyKey} · {project.status}
                </span>
                {project.amount && (
                  <span className="font-mono text-[15px] font-normal tabular-nums text-[var(--ink)] md:mt-1">
                    {project.amount}
                  </span>
                )}
              </div>

              <div className="md:col-span-9">
                <h3 className="text-[18px] font-medium leading-[1.4] text-[var(--ink)]">
                  {project.title}
                </h3>
                <p className="mt-2 flex items-start gap-2.5 text-[15px] font-normal text-[var(--muted)] sm:items-center">
                  <span className="mt-0.5 shrink-0 sm:mt-0">
                    <OrgLogo name={project.agency} size="sm" />
                  </span>
                  <span className="min-w-0">{project.agency}</span>
                </p>
                <p className="mt-2.5 max-w-[60ch] text-[17px] font-light leading-[1.6] text-[var(--ink)]">
                  {project.summary}
                </p>
                <p className="mt-2.5 font-mono text-[13px] text-[var(--muted)]">
                  {project.tags.join(' · ')}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
