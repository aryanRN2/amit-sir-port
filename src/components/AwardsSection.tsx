import { Award, Globe2, Medal, Sparkles } from 'lucide-react';
import { AWARDS } from '../data/career';
import type { AwardItem } from '../types';

const ICONS: Record<AwardItem['category'], typeof Award> = {
  National: Award,
  International: Globe2,
  Fellowship: Sparkles,
  Society: Medal,
};

export function AwardsSection() {
  return (
    <section
      id="awards"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0c121a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-forest-700 uppercase dark:text-forest-400">
            Honors &amp; Distinctions
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Awards &amp; Fellowships
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AWARDS.map((award) => {
            const Icon = ICONS[award.category];
            return (
              <article
                key={`${award.year}-${award.title}`}
                className="flex flex-col rounded-2xl border border-slate-200/90 bg-stone-50/70 p-6 transition-all hover:border-saffron-500/60 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#0f1621] dark:hover:border-saffron-500/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800/70">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
                    {award.year}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-slate-900 dark:text-white">
                  {award.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-forest-800 dark:text-forest-300">
                  {award.organization}
                </p>
                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {award.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
