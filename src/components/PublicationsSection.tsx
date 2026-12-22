import { useMemo, useState } from 'react';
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
  { key: 'all', label: 'All' },
  { key: 'article', label: 'Articles' },
  { key: 'book-chapter', label: 'Chapters' },
  { key: 'review', label: 'Reviews' },
  { key: 'conference-paper', label: 'Conference' },
  { key: 'preprint', label: 'Preprints' },
  { key: 'dataset', label: 'Datasets' },
  { key: 'book', label: 'Books' },
];

const TYPE_LABELS: Record<PublicationItem['type'], string> = {
  article: 'Article',
  'book-chapter': 'Chapter',
  review: 'Review',
  book: 'Book',
  preprint: 'Preprint',
  'conference-paper': 'Conference',
  dataset: 'Dataset',
  editorial: 'Editorial',
  other: 'Other',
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

function getPaperUrl(pub: PublicationItem): string {
  if (pub.oaUrl) return pub.oaUrl;
  if (pub.doi) return pub.doi;
  return `https://scholar.google.com/scholar?q=${encodeURIComponent(`${pub.title} ${pub.year || ''}`.trim())}`;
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
    <section id="publications" className="scroll-mt-20 border-b border-[var(--rule)] py-14 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="label-mono">Complete Catalog</p>
            <h2 className="mt-3 text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
              Publications
            </h2>
          </div>
          <a
            href="https://scholar.google.com/citations?user=qR0tCrIAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="link-editorial inline-flex min-h-[44px] shrink-0 items-center text-[15px] font-normal"
          >
            View on Google Scholar
          </a>
        </div>

        {/* Type filter tabs */}
        <div
          className="no-scrollbar mt-8 flex gap-5 overflow-x-auto border-b border-[var(--rule)] pr-10 sm:mt-10 sm:gap-6 sm:pr-0"
          style={{
            WebkitMaskImage: 'linear-gradient(to right, black 88%, transparent 100%)',
            maskImage: 'linear-gradient(to right, black 88%, transparent 100%)',
          }}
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
                className={`relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap text-[15px] font-normal transition-colors ${
                  active
                    ? 'text-[var(--accent)] after:absolute after:inset-x-0 after:bottom-0 after:border-b after:border-[var(--accent)]'
                    : 'text-[var(--muted)] hover:text-[var(--accent)]'
                }`}
              >
                {tab.label}&nbsp;
                <span className="font-mono text-[13px] tabular-nums text-[var(--muted)]">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Aligned Search, Year, Sort fields + real Open access checkbox */}
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-12 sm:items-end sm:gap-x-6">
          <div className="col-span-2 flex flex-col sm:col-span-6">
            <label htmlFor="pub-search-input" className="label-mono block">
              Search
            </label>
            <input
              id="pub-search-input"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Title, journal, author, DOI, or PNAS…"
              className="mt-2 h-11 w-full rounded-none border-b border-[var(--rule)] bg-transparent text-[16px] font-normal text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none sm:text-[15px]"
            />
          </div>

          <div className="col-span-1 flex flex-col sm:col-span-2">
            <label htmlFor="pub-year-select" className="label-mono block">
              Year
            </label>
            <select
              id="pub-year-select"
              value={yearFilter}
              onChange={(e) => {
                setYearFilter(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="mt-2 h-11 w-full cursor-pointer rounded-none border-b border-[var(--rule)] bg-[var(--bg)] text-[16px] font-normal text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none sm:text-[15px]"
            >
              <option value="all">All years</option>
              {years.map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div className="col-span-1 flex flex-col sm:col-span-2">
            <label htmlFor="pub-sort-select" className="label-mono block">
              Sort
            </label>
            <select
              id="pub-sort-select"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="mt-2 h-11 w-full cursor-pointer rounded-none border-b border-[var(--rule)] bg-[var(--bg)] text-[16px] font-normal text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none sm:text-[15px]"
            >
              <option value="cited">Most cited</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>

          <div className="col-span-2 flex items-end sm:col-span-2">
            <label
              htmlFor="pub-oa-checkbox"
              className="inline-flex h-11 cursor-pointer items-center gap-2.5 text-[15px] font-normal text-[var(--ink)]"
            >
              <input
                id="pub-oa-checkbox"
                type="checkbox"
                checked={oaOnly}
                onChange={(e) => {
                  setOaOnly(e.target.checked);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="h-4 w-4 cursor-pointer accent-[var(--accent)]"
              />
              <span className="whitespace-nowrap">Open access only</span>
            </label>
          </div>
        </div>

        {/* Status line */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 pb-2 text-[15px] text-[var(--muted)]">
          <span className="tabular-nums">
            Showing {displayed.length} of {filtered.length} matching records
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
              className="link-editorial inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center px-2 text-[15px] font-normal"
            >
              Reset
            </button>
          )}
        </div>

        {/* Publications list */}
        {displayed.length === 0 ? (
          <div className="border-y border-[var(--rule)] py-16 text-center text-[17px] font-light text-[var(--muted)]">
            No publications match the current filter.
          </div>
        ) : (
          <ol className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {displayed.map((pub) => {
              const authorList =
                pub.authorCount > pub.authors.length
                  ? `${pub.authors.join(', ')} (+${pub.authorCount - pub.authors.length} more)`
                  : pub.authors.join(', ');
              const paperUrl = getPaperUrl(pub);

              return (
                <li
                  key={pub.id}
                  className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:gap-6"
                >
                  <div className="flex items-baseline gap-3 md:col-span-2 md:flex-col md:gap-1">
                    <span className="font-mono text-[13px] font-normal tabular-nums text-[var(--ink)]">
                      {pub.year || '—'}
                    </span>
                    <span className="font-mono text-[13px] uppercase tracking-[0.04em] text-[var(--muted)]">
                      {TYPE_LABELS[pub.type]}
                      {pub.isOa ? ' · OA' : ''}
                    </span>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="text-[17px] font-medium leading-[1.45] text-[var(--ink)]">
                      <a
                        href={paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-[var(--accent)] hover:underline hover:decoration-[var(--accent)] hover:underline-offset-4"
                      >
                        {pub.title}
                      </a>
                    </h3>
                    <p className="mt-1.5 text-[15px] font-light leading-[1.55] text-[var(--muted)]">
                      {authorList}
                    </p>
                    <p className="mt-1 text-[15px] font-normal text-[var(--ink)]">
                      {pub.venue}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 md:col-span-2 md:flex-col md:items-end md:justify-start md:gap-1">
                    <div className="font-mono text-[13px] font-normal tabular-nums text-[var(--muted)]">
                      {pub.citedBy.toLocaleString()} citations
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleCopy(pub)}
                        className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center px-2 text-[15px] font-normal text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                      >
                        {copiedId === pub.id ? 'Copied' : 'Cite'}
                      </button>
                      <a
                        href={paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-editorial inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-[15px] font-normal"
                      >
                        Paper
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        {visibleCount < filtered.length && (
          <div className="mt-8">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 24)}
              className="link-editorial inline-flex min-h-[44px] cursor-pointer items-center text-[15px] font-normal"
            >
              Load more publications ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
