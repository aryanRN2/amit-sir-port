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
  TOP_COAUTHORS,
  TOP_VENUES,
  TYPE_BREAKDOWN,
  YEARLY_METRICS,
} from '../data/publications';
import type { ThemeMode } from '../types';

interface MetricsChartsProps {
  theme: ThemeMode;
}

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

export function MetricsCharts({ theme }: MetricsChartsProps) {
  const isDark = theme === 'dark';
  const ink = isDark ? '#EAEAE6' : '#111111';
  const muted = isDark ? '#B0B0AA' : '#555555';
  const rule = isDark ? '#2A2A27' : '#E5E5E2';
  const accent = isDark ? '#6EA89E' : '#24574F';
  const tooltipBg = isDark ? '#181816' : '#FAFAF8';

  const typeData = TYPE_BREAKDOWN.filter((t) => t.count >= 2).map((t) => ({
    name: TYPE_LABELS[t.type] || t.type,
    count: t.count,
  }));

  const maxCoauthor = TOP_COAUTHORS[0]?.count || 1;

  return (
    <section id="metrics" className="scroll-mt-20 border-b border-[var(--rule)] py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--rule)] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="label-mono">Scholarly Trajectory</p>
            <h2 className="mt-3 text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
              Output &amp; Citation Trends
            </h2>
          </div>
          <p className="font-mono text-[13px] font-normal tabular-nums text-[var(--muted)]">
            {BIBLIOMETRICS.oaCount} open-access records · OpenAlex A5086897047
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 border-b border-[var(--rule)] py-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[17px] font-medium text-[var(--ink)]">
                Annual Citations &amp; Publications (2011–2026)
              </h3>
              <span className="font-mono text-[13px] uppercase tracking-[0.04em] text-[var(--muted)]">
                Bars: Citations · Line: Works
              </span>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={YEARLY_METRICS} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                  <CartesianGrid stroke={rule} vertical={false} />
                  <XAxis
                    dataKey="year"
                    tick={{ fill: muted, fontSize: 13, fontFamily: 'Geist Mono, monospace' }}
                    axisLine={{ stroke: rule }}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="left"
                    tick={{ fill: muted, fontSize: 13, fontFamily: 'Geist Mono, monospace' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fill: muted, fontSize: 13, fontFamily: 'Geist Mono, monospace' }}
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

          <div className="lg:col-span-4 lg:border-l lg:border-[var(--rule)] lg:pl-10">
            <h3 className="mb-1 text-[17px] font-medium text-[var(--ink)]">
              Publication Mix
            </h3>
            <p className="mb-6 text-[15px] font-normal text-[var(--muted)]">
              {BIBLIOMETRICS.totalWorks} OpenAlex records (+2 BHU 2026)
            </p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={typeData} layout="vertical" margin={{ top: 0, right: 16, left: 4, bottom: 0 }}>
                  <CartesianGrid stroke={rule} horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fill: muted, fontSize: 13, fontFamily: 'Geist Mono, monospace' }}
                    axisLine={{ stroke: rule }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={126}
                    tick={{ fill: muted, fontSize: 13 }}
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

        <div className="grid grid-cols-1 gap-12 pt-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h3 className="label-mono mb-6">Frequent Collaborators (OpenAlex Co-authors)</h3>
            <ul className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
              {TOP_COAUTHORS.slice(0, 10).map((c) => (
                <li key={c.name} className="grid grid-cols-12 items-center gap-4 py-2.5">
                  <span className="col-span-6 truncate text-[15px] font-normal text-[var(--ink)]">
                    {c.name}
                  </span>
                  <div className="col-span-4 h-px bg-[var(--rule)]">
                    <div
                      className="h-[2px] -translate-y-[0.5px] bg-[var(--accent)]"
                      style={{ width: `${Math.max(8, (c.count / maxCoauthor) * 100)}%` }}
                    />
                  </div>
                  <span className="col-span-2 text-right font-mono text-[13px] tabular-nums text-[var(--muted)]">
                    {c.count}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-[var(--rule)] lg:pl-10">
            <h3 className="label-mono mb-6">Recurring Journals &amp; Proceedings</h3>
            <ul className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
              {TOP_VENUES.map((v) => (
                <li
                  key={v.name}
                  className="flex items-baseline justify-between gap-4 py-2.5"
                >
                  <span className="text-[15px] font-normal text-[var(--ink)]">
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
