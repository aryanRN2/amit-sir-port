import { RESEARCH_NETWORKS } from '../data/home';
import { PROFILE } from '../data/profile';

export function Hero() {
  return (
    <section id="metrics" className="scroll-mt-8 border-b border-[var(--rule)] py-10 sm:py-12">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div
          aria-label="Key academic metrics"
          className="grid grid-cols-2 border-y border-[var(--rule)] sm:grid-cols-3 lg:grid-cols-6"
        >
          {PROFILE.highlights.map((item, idx) => (
            <div
              key={item.label}
              className={`min-w-0 py-4 pr-3 sm:py-5 sm:pr-4 ${
                idx >= 2 ? 'border-t border-[var(--rule)] lg:border-t-0' : ''
              } ${idx === 2 ? 'sm:border-t-0' : ''} ${
                idx % 2 === 1 ? 'border-l border-[var(--rule)] pl-3 sm:border-l-0 sm:pl-0' : ''
              } ${
                idx % 3 !== 0 ? 'sm:border-l sm:border-[var(--rule)] sm:pl-4' : 'sm:border-l-0 sm:pl-0'
              } ${
                idx > 0 ? 'lg:border-l lg:border-[var(--rule)] lg:pl-4' : 'lg:border-l-0 lg:pl-0'
              }`}
            >
              <div className="whitespace-nowrap tabular-nums text-[20px] font-light leading-none tracking-[-0.03em] text-[var(--ink)] sm:text-[26px]">
                {item.value}
              </div>
              <div className="label-mono mt-2.5 break-words" style={{ letterSpacing: '0.05em' }}>
                {item.label}
              </div>
              <div className="mt-1 text-[13px] font-normal leading-[1.4] text-[var(--muted)]">
                {item.sublabel}
              </div>
            </div>
          ))}
        </div>

        <p
          aria-label="Research networks and funding agencies"
          className="mt-6 font-mono text-[13px] leading-[1.8] text-[var(--muted)]"
        >
          {RESEARCH_NETWORKS.map((network, idx) => (
            <span key={network}>
              {idx > 0 && (
                <span aria-hidden="true" className="mx-2 text-[var(--rule)]">
                  ·
                </span>
              )}
              {network}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
