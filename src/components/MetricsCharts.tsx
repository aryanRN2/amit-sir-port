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

const TYPE_COLORS = ['#0f766e', '#d97706', '#0284c7', '#6366f1', '#14b8a6', '#64748b'];

export function MetricsCharts({ theme }: MetricsChartsProps) {
  const isDark = theme === 'dark';
  const axisColor = isDark ? '#94a3b8' : '#475569';
  const gridColor = isDark ? '#1e293b' : '#e2e8f0';
  const tooltipBg = isDark ? '#0f172a' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#cbd5e1';

  const typeData = TYPE_BREAKDOWN.filter((t) => t.count >= 2).map((t) => ({
    name: TYPE_LABELS[t.type] || t.type,
    count: t.count,
  }));

  const maxCoauthor = TOP_COAUTHORS[0]?.count || 1;

  return (
    <section id="metrics" className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-forest-700 uppercase dark:text-forest-400">
              Scholarly Impact
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Bibliometrics &amp; Citation Trajectory
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Verified publication and citation analytics sourced directly from OpenAlex (Author{' '}
              <span className="font-mono text-xs">A5086897047</span>) and linked ORCID records.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              {BIBLIOMETRICS.totalCitations.toLocaleString()} Citations
            </span>
            <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              h-index: {BIBLIOMETRICS.hIndex}
            </span>
            <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              {BIBLIOMETRICS.oaCount} Open Access
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* Citations & Works Per Year */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-2 dark:border-slate-800 dark:bg-[#0f1621]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Citations &amp; Publications by Year (2011–2026)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Bars: Annual citations · Line: Works published
                </p>
              </div>
              <span className="rounded-full bg-forest-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-forest-800 dark:bg-forest-950 dark:text-forest-300">
                2-yr mean: {BIBLIOMETRICS.twoYearMeanCitedness}
              </span>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={YEARLY_METRICS} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis
                    yAxisId="left"
                    tick={{ fill: axisColor, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fill: axisColor, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    separator=": "
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      border: `1px solid ${tooltipBorder}`,
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="citations"
                    name="Citations"
                    fill={isDark ? '#14b8a6' : '#0f766e'}
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="works"
                    name="Works"
                    stroke={isDark ? '#f59e0b' : '#b45309'}
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: isDark ? '#f59e0b' : '#b45309' }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Output Type Breakdown */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#0f1621]">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Publication Mix
            </h3>
            <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
              Breakdown across {BIBLIOMETRICS.totalWorks} OpenAlex records (+2 BHU 2026)
            </p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={typeData} layout="vertical" margin={{ top: 0, right: 18, left: 6, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                  <XAxis type="number" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={108}
                    tick={{ fill: axisColor, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    separator=": "
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      border: `1px solid ${tooltipBorder}`,
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" name="Records" radius={[0, 4, 4, 0]} maxBarSize={20}>
                    {typeData.map((_, i) => (
                      <Cell key={i} fill={TYPE_COLORS[i % TYPE_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Co-authors & Top Venues */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#0f1621]">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Frequent Research Collaborators
            </h3>
            <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
              Top co-authors by shared OpenAlex publications
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {TOP_COAUTHORS.slice(0, 10).map((c) => (
                <div key={c.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                      {c.name}
                    </span>
                    <span className="ml-2 font-mono text-[11px] font-semibold text-forest-700 dark:text-forest-400">
                      {c.count}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-forest-600 dark:bg-forest-400"
                      style={{ width: `${Math.max(8, (c.count / maxCoauthor) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#0f1621]">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Recurring Journals &amp; Proceedings
            </h3>
            <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
              Frequently published peer-reviewed outlets
            </p>
            <div className="flex flex-wrap gap-2">
              {TOP_VENUES.map((v) => (
                <span
                  key={v.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300"
                >
                  <span>{v.name}</span>
                  <span className="rounded bg-forest-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-forest-800 dark:bg-forest-950 dark:text-forest-300">
                    {v.count}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
