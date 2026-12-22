import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Filter,
  Search,
  Unlock,
} from 'lucide-react';
import { PUBLICATIONS } from '../data/publications';
import type { PublicationItem } from '../types';

type TypeFilter =
  | 'all'
  | 'article'
  | 'book-chapter'
  | 'review'
  | 'conference-paper'
  | 'preprint'
  | 'dataset'
  | 'book';

type SortMode = 'cited' | 'newest' | 'oldest';

const TYPE_TABS: { key: TypeFilter; label: string }[] = [
  { key: 'all', label: 'All Works' },
  { key: 'article', label: 'Journal Articles' },
  { key: 'book-chapter', label: 'Book Chapters' },
  { key: 'review', label: 'Reviews' },
  { key: 'conference-paper', label: 'Conference' },
  { key: 'preprint', label: 'Preprints' },
  { key: 'dataset', label: 'Datasets' },
  { key: 'book', label: 'Books' },
];

const TYPE_LABELS: Record<PublicationItem['type'], string> = {
  article: 'Journal Article',
  'book-chapter': 'Book Chapter',
  review: 'Review',
  book: 'Book',
  preprint: 'Preprint',
  'conference-paper': 'Conference',
  dataset: 'Dataset',
  editorial: 'Editorial',
  other: 'Other',
};

const TYPE_STYLES: Record<PublicationItem['type'], string> = {
  article: 'bg-forest-50 text-forest-800 dark:bg-forest-950/70 dark:text-forest-300',
  'book-chapter': 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  review: 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
  book: 'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
  preprint: 'bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
  'conference-paper': 'bg-purple-50 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300',
  dataset: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  editorial: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  other: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

const PAGE_SIZE = 18;

function formatCitation(pub: PublicationItem): string {
  const authorText =
    pub.authorCount > pub.authors.length
      ? `${pub.authors.join(', ')}, et al.`
      : pub.authors.join(', ');
  const doiText = pub.doi ? ` ${pub.doi}` : '';
  return `${authorText} (${pub.year}). ${pub.title}. ${pub.venue}.${doiText}`;
}

export function PublicationsSection() {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [oaOnly, setOaOnly] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('cited');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const years = useMemo(() => {
    const s = new Set<number>();
    PUBLICATIONS.forEach((p) => {
      if (p.year >= 2006) s.add(p.year);
    });
    return Array.from(s).sort((a, b) => b - a);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PUBLICATIONS.filter((p) => {
      if (typeFilter !== 'all' && p.type !== typeFilter) return false;
      if (yearFilter !== 'all' && String(p.year) !== yearFilter) return false;
      if (oaOnly && !p.isOa) return false;
      if (!q) return true;
      const venueLower = p.venue.toLowerCase();
      const aliasMatch =
        (q === 'pnas' && venueLower.includes('proceedings of the national academy of sciences')) ||
        (q === 'nee' && venueLower.includes('nature ecology')) ||
        (q === 'stoten' && venueLower.includes('science of the total environment')) ||
        (q === 'jisrs' && venueLower.includes('indian society of remote sensing'));
      return (
        aliasMatch ||
        p.title.toLowerCase().includes(q) ||
        venueLower.includes(q) ||
        (p.doi ? p.doi.toLowerCase().includes(q) : false) ||
        p.authors.some((a) => a.toLowerCase().includes(q)) ||
        String(p.year).includes(q)
      );
    });

    const sorted = [...list];
    if (sortMode === 'cited') {
      sorted.sort((a, b) => b.citedBy - a.citedBy || b.year - a.year);
    } else if (sortMode === 'newest') {
      sorted.sort((a, b) => b.year - a.year || b.citedBy - a.citedBy);
    } else {
      sorted.sort((a, b) => a.year - b.year || b.citedBy - a.citedBy);
    }
    return sorted;
  }, [query, typeFilter, yearFilter, oaOnly, sortMode]);

  const displayed = filtered.slice(0, visibleCount);

  const handleCopy = async (pub: PublicationItem) => {
    try {
      await navigator.clipboard.writeText(formatCitation(pub));
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="publications"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-forest-700 uppercase dark:text-forest-400">
              Complete Indexed Catalog ({PUBLICATIONS.length} Records)
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Publications Explorer
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Search, filter, sort by citation impact or year, and copy formatted citations across all indexed journal articles, book chapters, preprints, and datasets.
            </p>
          </div>
          <a
            href="https://scholar.google.com/citations?user=qR0tCrIAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-forest-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-forest-800 dark:bg-forest-700 dark:hover:bg-forest-800"
          >
            Open Google Scholar
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Type Tabs (Scrollable single row per modern accessibility best practice) */}
        <div
          className="no-scrollbar mt-8 flex gap-1.5 overflow-x-auto border-b border-slate-200 pb-0 dark:border-slate-800"
          role="tablist"
          aria-label="Filter publications by type"
        >
          {TYPE_TABS.map((tab) => {
            const active = typeFilter === tab.key;
            const count =
              tab.key === 'all'
                ? PUBLICATIONS.length
                : PUBLICATIONS.filter((p) => p.type === tab.key).length;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setTypeFilter(tab.key);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`relative flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'text-forest-800 after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-forest-700 dark:text-forest-300 dark:after:border-forest-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span className="rounded-full bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search + Filter Controls */}
        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_auto_auto]">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="pub-search-input" className="sr-only">
              Search publications
            </label>
            <input
              id="pub-search-input"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search title, journal, author, or topic (e.g., PNAS, Himalayan, flood, urban)..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-500/20 dark:border-slate-700 dark:bg-[#0f1621] dark:text-white"
            />
          </div>

          <div className="relative">
            <Filter
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="pub-year-select" className="sr-only">
              Filter by year
            </label>
            <select
              id="pub-year-select"
              value={yearFilter}
              onChange={(e) => {
                setYearFilter(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white py-2.5 pl-8 pr-8 text-sm font-medium text-slate-800 focus:border-forest-600 focus:outline-none dark:border-slate-700 dark:bg-[#0f1621] dark:text-slate-200"
            >
              <option value="all">All Years</option>
              {years.map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pub-sort-select" className="sr-only">
              Sort publications
            </label>
            <select
              id="pub-sort-select"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-forest-600 focus:outline-none dark:border-slate-700 dark:bg-[#0f1621] dark:text-slate-200"
            >
              <option value="cited">Most Cited</option>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              setOaOnly((v) => !v);
              setVisibleCount(PAGE_SIZE);
            }}
            aria-pressed={oaOnly}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
              oaOnly
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-[#0f1621] dark:text-slate-300'
            }`}
          >
            <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
            Open Access
          </button>
        </div>

        {/* Status Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            Showing <strong className="text-slate-900 dark:text-white">{displayed.length}</strong> of{' '}
            <strong className="text-slate-900 dark:text-white">{filtered.length}</strong> matching publications
          </span>
          {(query || typeFilter !== 'all' || yearFilter !== 'all' || oaOnly) && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setTypeFilter('all');
                setYearFilter('all');
                setOaOnly(false);
                setVisibleCount(PAGE_SIZE);
              }}
              className="cursor-pointer font-semibold text-forest-700 hover:underline dark:text-forest-400"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Publications List */}
        {displayed.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-[#0f1621]">
            <BookOpen className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
            <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
              No publications match your current filter.
            </p>
            <p className="mt-1 text-xs text-slate-500">Try clearing search terms or switching year/type filters.</p>
          </div>
        ) : (
          <ol className="mt-5 grid gap-3">
            {displayed.map((pub) => {
              const authorList =
                pub.authorCount > pub.authors.length
                  ? `${pub.authors.join(', ')} (+${pub.authorCount - pub.authors.length} more)`
                  : pub.authors.join(', ');
              return (
                <li
                  key={pub.id}
                  className="group rounded-2xl border border-slate-200/90 bg-white p-4 transition-colors hover:border-forest-500/50 sm:p-5 dark:border-slate-800 dark:bg-[#0f1621] dark:hover:border-forest-500/40"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-forest-700 dark:text-forest-400">
                          {pub.year || '—'}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase ${TYPE_STYLES[pub.type]}`}
                        >
                          {TYPE_LABELS[pub.type]}
                        </span>
                        {pub.isOa && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                            <Unlock className="h-2.5 w-2.5" aria-hidden="true" />
                            OA
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-serif text-[17px] font-semibold leading-snug text-slate-900 dark:text-white">
                        {pub.doi ? (
                          <a
                            href={pub.doi}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-forest-700 hover:underline dark:hover:text-forest-300"
                          >
                            {pub.title}
                          </a>
                        ) : (
                          pub.title
                        )}
                      </h3>

                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {authorList}
                      </p>
                      <p className="mt-1 text-xs font-medium italic text-slate-700 dark:text-slate-300">
                        {pub.venue}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-row items-center gap-2 sm:flex-col sm:items-end">
                      <div className="rounded-xl border border-slate-200 bg-stone-50 px-3 py-1.5 text-center dark:border-slate-700/80 dark:bg-slate-900">
                        <div className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                          {pub.citedBy.toLocaleString()}
                        </div>
                        <div className="text-[9px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          Citations
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopy(pub)}
                          title="Copy citation"
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 transition-colors hover:border-forest-500 hover:text-forest-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-forest-400"
                        >
                          {copiedId === pub.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-600" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Cite
                            </>
                          )}
                        </button>
                        {(pub.oaUrl || pub.doi) && (
                          <a
                            href={pub.oaUrl || pub.doi || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-forest-50 px-2.5 py-1.5 text-[11px] font-semibold text-forest-800 transition-colors hover:bg-forest-100 dark:bg-forest-950/80 dark:text-forest-300 dark:hover:bg-forest-900/70"
                          >
                            Paper
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        {visibleCount < filtered.length && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 24)}
              className="cursor-pointer rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-forest-600 hover:text-forest-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-forest-400"
            >
              Load More Publications ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
