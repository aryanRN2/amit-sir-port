import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BIBLIOMETRICS,
  PUBLICATIONS,
  TOP_COAUTHORS,
  TOP_VENUES,
  YEARLY_METRICS,
} from '../data/publications';

const TYPE_LABELS: Record<string, string> = {
  article: 'Journal Articles',
  'book-chapter': 'Book Chapters',
  'conference-paper': 'Conference Works',
  preprint: 'Preprints',
  review: 'Reviews',
  dataset: 'Datasets',
  editorial: 'Editorials',
  book: 'Books',
  other: 'Other',
};

function useIsNarrow() {
  const [narrow, setNarrow] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = (e: MediaQueryListEvent) => setNarrow(e.matches);
    setNarrow(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return narrow;
}

export function MetricsCharts() {
  const isNarrow = useIsNarrow();
  const ink = '#111111';
  const muted = '#555555';
  const rule = '#E5E5E2';
  const accent = '#24574F';
  const tooltipBg = '#FAFAF8';

  const actualOaCount = PUBLICATIONS.filter((p) => p.isOa).length;
  const typeCounts = new Map<string, number>();
  for (const pub of PUBLICATIONS) {
    typeCounts.set(pub.type, (typeCounts.get(pub.type) ?? 0) + 1);
  }
  const typeData = [...typeCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([type, count]) => ({
      name: TYPE_LABELS[type] || type,
      count,
    }));

  const maxCoauthor = TOP_COAUTHORS[0]?.count || 1;
  const tickFontSize = isNarrow ? 11 : 13;

  return (
    <section id="metrics" className="scroll-mt-20 border-b border-[var(--rule)] py-12 sm:py-16">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--rule)] pb-6 sm:flex-row sm:items-end">
          <h2 className="text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
            Output &amp; Citation Trends
          </h2>
          <p className="font-mono text-[13px] font-normal tabular-nums text-[var(--muted)]">
            {actualOaCount} open-access records · OpenAlex {BIBLIOMETRICS.totalWorks} (+2 BHU 2026)
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 border-b border-[var(--rule)] py-10 sm:py-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[17px] font-medium text-[var(--ink)]">
                Annual Citations &amp; Publications (2011–2026)
              </h3>
              <span className="font-mono text-[12px] uppercase tracking-[0.04em] text-[var(--muted)] sm:text-[13px]">
                Bars: Citations · Line: Works (OpenAlex)
              </span>
            </div>
            <div className="h-64 w-full sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={YEARLY_METRICS}
                  margin={{ top: 8, right: isNarrow ? 2 : 8, left: isNarrow ? -8 : -10, bottom: 0 }}
                >
                  <CartesianGrid stroke={rule} vertical={false} />
                  <XAxis
                    dataKey="year"
                    minTickGap={isNarrow ? 22 : 14}
                    interval="preserveStartEnd"
                    tick={{ fill: muted, fontSize: tickFontSize, fontFamily: 'Geist Mono, monospace' }}
                    axisLine={{ stroke: rule }}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="left"
                    width={isNarrow ? 42 : 52}
                    tick={{ fill: muted, fontSize: tickFontSize, fontFamily: 'Geist Mono, monospace' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    width={isNarrow ? 26 : 36}
                    tick={{ fill: muted, fontSize: tickFontSize, fontFamily: 'Geist Mono, monospace' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    separator=": "
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      border: `1px solid ${rule}`,
                      borderRadius: '0px',
                      boxShadow: 'none',
                      color: ink,
                      fontSize: '13px',
                      fontFamily: 'Geist Mono, monospace',
                    }}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="citations"
                    name="Citations"
                    fill={accent}
                    maxBarSize={26}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="works"
                    name="Works"
                    stroke={ink}
                    strokeWidth={1.5}
                    dot={{ r: 2.5, fill: ink }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-4 lg:border-l lg:border-[var(--rule)] lg:pl-10">
            <h3 className="mb-1 text-[17px] font-medium text-[var(--ink)]">
              Publication Mix
            </h3>
            <p className="mb-6 text-[15px] font-normal text-[var(--muted)]">
              {PUBLICATIONS.length} total catalog records ({BIBLIOMETRICS.totalWorks} OpenAlex + 2 BHU 2026)
            </p>
            <div className="h-64 w-full sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={typeData}
                  layout="vertical"
                  margin={{ top: 0, right: isNarrow ? 18 : 16, left: 0, bottom: 0 }}
                >
                  <CartesianGrid stroke={rule} horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fill: muted, fontSize: tickFontSize, fontFamily: 'Geist Mono, monospace' }}
                    axisLine={{ stroke: rule }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={isNarrow ? 108 : 126}
                    tick={{ fill: muted, fontSize: isNarrow ? 12 : 13 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    separator=": "
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      border: `1px solid ${rule}`,
                      borderRadius: '0px',
                      boxShadow: 'none',
                      color: ink,
                      fontSize: '13px',
                      fontFamily: 'Geist Mono, monospace',
                    }}
                  />
                  <Bar dataKey="count" name="Records" maxBarSize={18}>
                    {typeData.map((_, i) => (
                      <Cell key={i} fill={i === 0 ? accent : i === 1 ? ink : muted} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 pt-10 sm:pt-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <h3 className="label-mono mb-6">Frequent Collaborators (OpenAlex Co-authors)</h3>
            <ul className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
              {TOP_COAUTHORS.map((c) => {
                const displayName = c.name === 'Diksha Diksha' ? 'Diksha' : c.name;
                return (
                  <li key={c.name} className="grid grid-cols-12 items-center gap-3 py-2.5 sm:gap-4">
                    <span className="col-span-7 truncate text-[15px] font-normal text-[var(--ink)] sm:col-span-6">
                      {displayName}
                    </span>
                    <div className="col-span-3 h-px bg-[var(--rule)] sm:col-span-4">
                      <div
                        className="h-[2px] -translate-y-[0.5px] bg-[var(--accent)]"
                        style={{ width: `${Math.max(8, (c.count / maxCoauthor) * 100)}%` }}
                      />
                    </div>
                    <span className="col-span-2 text-right font-mono text-[13px] tabular-nums text-[var(--muted)]">
                      {c.count}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-6 lg:border-l lg:border-[var(--rule)] lg:pl-10">
            <h3 className="label-mono mb-6">Recurring Journals &amp; Proceedings</h3>
            <ul className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
              {TOP_VENUES.map((v) => (
                <li
                  key={v.name}
                  className="flex items-baseline justify-between gap-4 py-2.5"
                >
                  <span className="min-w-0 text-[15px] font-normal text-[var(--ink)]">
                    {v.name}
                  </span>
                  <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--muted)]">
                    {v.count}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
