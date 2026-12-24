import { RESEARCH_NETWORKS, RESEARCH_PILLARS, SENSOR_MISSIONS } from '../data/research';
import { OrgLogo } from './OrgLogo';

export function ResearchSection() {
  return (
    <section id="research" className="scroll-mt-20 border-b border-[var(--rule)] py-12 sm:py-16">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <h2 className="text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
              Research Pillars
            </h2>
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

        <div className="mt-16 border-t border-[var(--rule)] pt-10">
          <h3 className="label-mono mb-8">Missions, Sensors &amp; Platforms</h3>
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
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

        <div className="mt-16 border-t border-[var(--rule)] pt-10">
          <h3 className="label-mono mb-8">Research Networks &amp; Consortia</h3>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_NETWORKS.map((net) => (
              <li key={net.name} className="border-t border-[var(--rule)] py-4">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 shrink-0">
                    <OrgLogo name={net.name} size="sm" />
                  </span>
                  <div className="min-w-0">
                    {net.url ? (
                      <a
                        href={net.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-editorial text-[16px] font-medium leading-[1.35]"
                      >
                        {net.name}
                      </a>
                    ) : (
                      <p className="text-[16px] font-medium leading-[1.35] text-[var(--ink)]">
                        {net.name}
                      </p>
                    )}
                    <p className="mt-1 text-[14px] font-normal text-[var(--muted)]">
                      {net.role}
                    </p>
                    <p className="mt-0.5 font-mono text-[12px] text-[var(--muted)]">
                      {net.scope}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
