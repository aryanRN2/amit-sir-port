import { Building2, Cpu, Globe2, Radar, Satellite, ShieldAlert, Trees } from 'lucide-react';
import { RESEARCH_PILLARS, SENSOR_MISSIONS } from '../data/research';
import type { ResearchPillar } from '../types';

const ICONS: Record<ResearchPillar['icon'], typeof Satellite> = {
  satellite: Satellite,
  trees: Trees,
  building: Building2,
  shield: ShieldAlert,
  cpu: Cpu,
  globe: Globe2,
};

export function ResearchSection() {
  return (
    <section
      id="research"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0c121a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-forest-700 uppercase dark:text-forest-400">
              Core Domains
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Research Pillars &amp; Methodologies
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Bridging satellite physics, ecosystem ecology, urban morphology, and machine learning to diagnose risk and build climate-resilient landscapes.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.icon];
            return (
              <article
                key={pillar.id}
                className="group flex flex-col rounded-2xl border border-slate-200/90 bg-stone-50/70 p-6 transition-all hover:border-forest-500/60 hover:bg-white hover:shadow-md hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0f1621] dark:hover:border-forest-500/50 dark:hover:bg-[#131c2a]"
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-forest-50 text-forest-700 ring-1 ring-forest-200/80 transition-colors group-hover:bg-forest-700 group-hover:text-white dark:bg-forest-950/70 dark:text-forest-300 dark:ring-forest-800/70">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {pillar.subtitle}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold text-slate-900 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  {pillar.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200/80 dark:bg-slate-900/90 dark:text-slate-300 dark:ring-slate-700/70"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Major Sensors & National Observatories Bar */}
        <div className="mt-12 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-forest-950 via-[#0d2429] to-slate-950 p-6 text-white shadow-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-400/15 text-teal-300 ring-1 ring-teal-400/30">
                <Radar className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-white">
                  Earth Observation Missions &amp; National Observatories
                </h3>
                <p className="text-xs text-slate-300">
                  Key multi-sensor campaigns and long-term monitoring infrastructure
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SENSOR_MISSIONS.map((m) => (
              <div
                key={m.name}
                className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
              >
                <span className="font-mono text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                  {m.agency}
                </span>
                <h4 className="mt-1 text-sm font-semibold text-white">{m.name}</h4>
                <p className="mt-1 text-[11px] font-medium text-teal-300/90">{m.category}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
