import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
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
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    if (selectedAgency === 'ALL') return RESEARCH_PROJECTS;
    return RESEARCH_PROJECTS.filter((p) => p.agencyKey === selectedAgency);
  }, [selectedAgency]);

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
          {filtered.map((project) => {
            const isOpen = Boolean(expandedIds[project.id]);
            const panelId = `project-details-${project.id}`;

            return (
              <li key={project.id}>
                <button
                  type="button"
                  onClick={() => toggleProject(project.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group grid w-full cursor-pointer grid-cols-1 gap-2 py-5 text-left transition-colors md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <div className="flex flex-row flex-wrap items-baseline justify-between gap-x-4 gap-y-1 md:col-span-3 md:flex-col md:justify-start md:gap-1">
                    <span className="font-mono text-[13px] font-normal tabular-nums text-[var(--muted)]">
                      {project.period}
                    </span>
                    <div className="flex items-baseline gap-3 md:flex-col md:gap-1">
                      <span className="font-mono text-[13px] uppercase tracking-[0.04em] text-[var(--muted)]">
                        {project.agencyKey} · {project.status}
                      </span>
                      {project.amount && (
                        <span className="font-mono text-[15px] font-normal tabular-nums text-[var(--ink)]">
                          {project.amount}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4 md:col-span-9">
                    <h3 className="text-[17px] font-medium leading-[1.4] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] sm:text-[18px]">
                      {project.title}
                    </h3>
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-[var(--muted)] transition-transform duration-200 group-hover:text-[var(--accent)] ${
                        isOpen ? 'rotate-180 text-[var(--accent)]' : ''
                      }`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="grid grid-cols-1 pb-6 md:grid-cols-12 md:gap-8"
                  >
                    <div className="hidden md:col-span-3 md:block" />
                    <div className="md:col-span-9">
                      <p className="flex items-start gap-2.5 text-[15px] font-normal text-[var(--muted)] sm:items-center">
                        <span className="mt-0.5 shrink-0 sm:mt-0">
                          <OrgLogo name={project.agency} size="sm" />
                        </span>
                        <span className="min-w-0">
                          {project.agency} · {project.role}
                        </span>
                      </p>
                      <p className="mt-3 max-w-[60ch] text-[16px] font-light leading-[1.6] text-[var(--ink)] sm:text-[17px]">
                        {project.summary}
                      </p>
                      <p className="mt-3 font-mono text-[13px] text-[var(--muted)]">
                        {project.tags.join(' · ')}
                      </p>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
