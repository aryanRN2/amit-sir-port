import { RESEARCH_PILLARS, SENSOR_MISSIONS } from '../data/research';
import { OrgLogo } from './OrgLogo';

export function ResearchSection() {
  return (
    <section id="research" className="scroll-mt-20 border-b border-[var(--rule)] py-14 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="label-mono">Core Domains</p>
            <h2 className="mt-3 text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
              Research Pillars
            </h2>
            <p className="mt-4 max-w-[34ch] text-[15px] font-light leading-[1.6] text-[var(--muted)]">
              Bridging satellite physics, ecosystem ecology, urban morphology, and machine learning.
            </p>
          </div>

          <div className="md:col-span-8">
            <ul className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
              {RESEARCH_PILLARS.map((pillar) => (
                <li key={pillar.id} className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6">
                  <div className="sm:col-span-5">
                    <h3 className="text-[18px] font-medium leading-[1.3] tracking-[-0.015em] text-[var(--ink)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[13px] uppercase tracking-[0.04em] text-[var(--muted)]">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="max-w-[54ch] text-[17px] font-light leading-[1.65] text-[var(--ink)]">
                      {pillar.description}
                    </p>
                    <p className="mt-2.5 text-[15px] font-normal text-[var(--muted)]">
                      {pillar.topics.join(' · ')}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 border-t border-[var(--rule)] pt-12">
          <h3 className="label-mono mb-8">Earth Observation Missions &amp; National Observatories</h3>
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {SENSOR_MISSIONS.map((m) => (
              <div key={m.name} className="border-t border-[var(--rule)] pt-4">
                <p className="flex items-start gap-2 font-mono text-[13px] uppercase tracking-[0.05em] text-[var(--muted)] sm:items-center">
                  <span className="mt-0.5 shrink-0 sm:mt-0">
                    <OrgLogo name={m.agency} size="sm" />
                  </span>
                  <span className="min-w-0">{m.agency}</span>
                </p>
                <h4 className="mt-2 text-[17px] font-medium leading-[1.35] text-[var(--ink)]">
                  {m.name}
                </h4>
                <p className="mt-1 text-[15px] font-normal text-[var(--muted)]">
                  {m.category}
                </p>
                <p className="mt-2 text-[15px] font-light leading-[1.55] text-[var(--muted)]">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
