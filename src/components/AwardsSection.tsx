import { AWARDS } from '../data/career';
import { OrgLogo } from './OrgLogo';

export function AwardsSection() {
  return (
    <section id="awards" className="scroll-mt-20 border-b border-[var(--rule)] py-14 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="label-mono">Honors &amp; Distinctions</p>
            <h2 className="mt-3 text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
              Awards &amp; Fellowships
            </h2>
          </div>

          <div className="md:col-span-8">
            <ol className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
              {AWARDS.map((award) => (
                <li
                  key={`${award.year}-${award.title}`}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="font-mono text-[13px] font-normal tabular-nums text-[var(--muted)] sm:col-span-2">
                    {award.year}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="text-[18px] font-medium leading-[1.35] text-[var(--ink)]">
                      {award.title}
                    </h3>
                    <p className="mt-1.5 flex items-start gap-2.5 text-[15px] font-normal text-[var(--muted)] sm:items-center">
                      <span className="mt-0.5 shrink-0 sm:mt-0">
                        <OrgLogo name={award.organization} size="sm" />
                      </span>
                      <span className="min-w-0">{award.organization} · {award.category}</span>
                    </p>
                    <p className="mt-2 max-w-[60ch] text-[17px] font-light leading-[1.6] text-[var(--ink)]">
                      {award.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
