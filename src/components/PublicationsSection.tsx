import { useEffect, useMemo, useState } from 'react';
import { PUBLICATIONS } from '../data/publications';
import type { PublicationItem } from '../types';
import { PublicationCover } from './PublicationCover';

type TypeFilter =
  | 'all'
  | 'article'
  | 'book-chapter'
  | 'review'
  | 'conference-paper'
  | 'preprint'
  | 'dataset'
  | 'book';

type SortMode = 'newest' | 'cited' | 'oldest';

const TYPE_OPTIONS: { value: TypeFilter; label: string }[] = [
  { value: 'all', label: 'All types' },
  { value: 'article', label: 'Journal articles' },
  { value: 'book-chapter', label: 'Book chapters' },
  { value: 'review', label: 'Reviews' },
  { value: 'conference-paper', label: 'Conference' },
  { value: 'preprint', label: 'Preprints' },
  { value: 'dataset', label: 'Datasets' },
  { value: 'book', label: 'Books' },
];

function isAmitKumar(name: string): boolean {
  const n = name.trim().toLowerCase();
  return n === 'amit kumar' || n === 'a. kumar' || n === 'kumar, amit';
}

function getPaperUrl(pub: PublicationItem): string | null {
  return pub.oaUrl || pub.doi || null;
}

function formatCitation(pub: PublicationItem): string {
  const authorText =
    pub.authorCount > pub.authors.length
      ? `${pub.authors.join(', ')}, et al.`
      : pub.authors.join(', ');
  const doiText = pub.doi ? ` ${pub.doi}` : '';
  return `${authorText} (${pub.year}). ${pub.title}. ${pub.venue}.${doiText}`;
}

interface AuthorLineProps {
  pub: PublicationItem;
  expanded: boolean;
  onToggle: () => void;
}

function AuthorLine({ pub, expanded, onToggle }: AuthorLineProps) {
  const { authors, authorCount } = pub;

  const { shown, hiddenCount } = useMemo(() => {
    if (expanded || authors.length <= 3) {
      return {
        shown: authors,
        hiddenCount: Math.max(0, authorCount - authors.length),
      };
    }

    const amitIdx = authors.findIndex(isAmitKumar);
    let selected: string[];

    if (amitIdx >= 3) {
      // Keep first 2 authors plus Amit Kumar so Amit Kumar is always visible
      selected = [authors[0], authors[1], authors[amitIdx]];
    } else {
      selected = authors.slice(0, 3);
    }

    return {
      shown: selected,
      hiddenCount: Math.max(0, authorCount - selected.length),
    };
  }, [authors, authorCount, expanded]);

  if (authors.length === 0) return null;

  return (
    <p className="mt-1.5 text-[15px] font-light leading-[1.6] text-[var(--muted)]">
      {shown.map((author, idx) => (
        <span key={`${author}-${idx}`}>
          {idx > 0 && ', '}
          {isAmitKumar(author) ? (
            <span className="font-medium text-[var(--ink)]">{author}</span>
          ) : (
            <span>{author}</span>
          )}
        </span>
      ))}
      {!expanded && hiddenCount > 0 && (
        <>
          {' '}
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={false}
            className="link-editorial cursor-pointer text-[14px] font-normal"
          >
            + {hiddenCount} more
          </button>
        </>
      )}
      {expanded && authors.length > 3 && (
        <>
          {' '}
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={true}
            className="link-editorial cursor-pointer text-[14px] font-normal"
          >
            Show less
          </button>
        </>
      )}
    </p>
  );
}

export function PublicationsSection() {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [oaOnly, setOaOnly] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [showEarlier, setShowEarlier] = useState(false);
  const [expandedAuthors, setExpandedAuthors] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!filterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filterOpen]);

  const summary = useMemo(() => {
    const total = PUBLICATIONS.length;
    const journalArticles = PUBLICATIONS.filter((p) => p.type === 'article').length;
    return { total, journalArticles };
  }, []);

  const years = useMemo(() => {
    const s = new Set<number>();
    PUBLICATIONS.forEach((p) => {
      if (p.year > 0) s.add(p.year);
    });
    return Array.from(s).sort((a, b) => b - a);
  }, []);

  const mostCited = useMemo(() => {
    return [...PUBLICATIONS]
      .sort((a, b) => b.citedBy - a.citedBy || b.year - a.year)
      .slice(0, 5);
  }, []);

  const isFiltering =
    query.trim().length > 0 ||
    typeFilter !== 'all' ||
    yearFilter !== 'all' ||
    oaOnly ||
    sortMode !== 'newest';

  const activeFilterCount =
    (typeFilter !== 'all' ? 1 : 0) +
    (yearFilter !== 'all' ? 1 : 0) +
    (oaOnly ? 1 : 0) +
    (sortMode !== 'newest' ? 1 : 0);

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
    } else if (sortMode === 'oldest') {
      sorted.sort((a, b) => a.year - b.year || b.citedBy - a.citedBy);
    } else {
      sorted.sort((a, b) => b.year - a.year || b.citedBy - a.citedBy);
    }
    return sorted;
  }, [query, typeFilter, yearFilter, oaOnly, sortMode]);

  const groupedByYear = useMemo(() => {
    const map = new Map<number, PublicationItem[]>();
    for (const pub of filtered) {
      const yr = pub.year || 0;
      const existing = map.get(yr);
      if (existing) {
        existing.push(pub);
      } else {
        map.set(yr, [pub]);
      }
    }
    const entries = Array.from(map.entries());
    entries.sort((a, b) => (sortMode === 'oldest' ? a[0] - b[0] : b[0] - a[0]));
    return entries;
  }, [filtered, sortMode]);

  const visibleGroups = useMemo(() => {
    if (isFiltering || showEarlier) return groupedByYear;
    return groupedByYear.slice(0, 2);
  }, [groupedByYear, isFiltering, showEarlier]);

  const hiddenYearsCount = Math.max(0, groupedByYear.length - 2);
  const hiddenWorksCount = useMemo(() => {
    if (isFiltering || showEarlier) return 0;
    return groupedByYear.slice(2).reduce((sum, [, items]) => sum + items.length, 0);
  }, [groupedByYear, isFiltering, showEarlier]);

  const handleCopy = async (pub: PublicationItem) => {
    try {
      await navigator.clipboard.writeText(formatCitation(pub));
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const handleClear = () => {
    setQuery('');
    setTypeFilter('all');
    setYearFilter('all');
    setSortMode('newest');
    setOaOnly(false);
  };

  const toggleAuthors = (id: string) => {
    setExpandedAuthors((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderEntry = (pub: PublicationItem) => {
    const paperUrl = getPaperUrl(pub);

    return (
      <li key={pub.id} className="py-5 sm:py-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <PublicationCover
              doi={pub.doi}
              venue={pub.venue}
              type={pub.type}
              year={pub.year}
              alt=""
              size="sm"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-[17px] font-medium leading-[1.45] text-[var(--ink)]">
                {paperUrl ? (
                  <a
                    href={paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[var(--accent)] hover:underline hover:decoration-[var(--accent)] hover:underline-offset-4"
                  >
                    {pub.title}
                  </a>
                ) : (
                  <span>{pub.title}</span>
                )}
              </h4>

              <p className="mt-1 text-[15px] font-normal text-[var(--muted)]">
                {pub.venue}
                {pub.year > 0 ? (
                  <>
                    {' · '}
                    <span className="font-mono text-[13px] tabular-nums">{pub.year}</span>
                  </>
                ) : null}
                {pub.isOa ? (
                  <>
                    {' · '}
                    <span className="font-mono text-[13px]">Open access</span>
                  </>
                ) : null}
              </p>

              <AuthorLine
                pub={pub}
                expanded={Boolean(expandedAuthors[pub.id])}
                onToggle={() => toggleAuthors(pub.id)}
              />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-4 pt-1 sm:flex-col sm:items-end sm:gap-1 sm:pt-0">
            <span className="font-mono text-[13px] font-normal tabular-nums text-[var(--muted)]">
              {pub.citedBy.toLocaleString()} citations
            </span>
            <button
              type="button"
              onClick={() => handleCopy(pub)}
              className="link-editorial inline-flex min-h-[36px] cursor-pointer items-center text-[14px] font-normal text-[var(--muted)] hover:text-[var(--accent)]"
            >
              {copiedId === pub.id ? 'Copied' : 'Cite'}
            </button>
          </div>
        </div>
      </li>
    );
  };

  return (
    <section id="publications" className="scroll-mt-20 border-b border-[var(--rule)] py-14 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        {/* 1. TOP */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--rule)] pb-8 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-[36px] font-light leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-[48px]">
              Publications
            </h1>
            <p className="mt-3 text-[17px] font-light text-[var(--muted)] tabular-nums">
              {summary.total} works, including {summary.journalArticles} journal articles
            </p>
          </div>

          <a
            href="https://scholar.google.com/citations?user=qR0tCrIAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="link-editorial inline-flex min-h-[44px] shrink-0 items-center text-[15px] font-normal"
          >
            Google Scholar
          </a>
        </div>

        {/* 4. SIMPLE CONTROLS: Search box + Filter button */}
        <div className="mt-8">
          <div className="flex items-end gap-4 sm:gap-6">
            <div className="min-w-0 flex-1">
              <label htmlFor="pub-search-input" className="sr-only">
                Search publications
              </label>
              <input
                id="pub-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, journal, author, or year…"
                className="h-11 w-full rounded-none border-b border-[var(--rule)] bg-transparent text-[16px] font-normal text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none sm:text-[15px]"
              />
            </div>

            <button
              type="button"
              onClick={() => setFilterOpen((v) => !v)}
              aria-expanded={filterOpen}
              aria-controls="pub-filter-panel"
              className={`inline-flex h-11 min-w-[44px] shrink-0 cursor-pointer items-center justify-center border-b px-2 text-[15px] font-normal transition-colors ${
                filterOpen || activeFilterCount > 0
                  ? 'border-[var(--accent)] text-[var(--accent)]'
                  : 'border-[var(--rule)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
              }`}
            >
              Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </button>
          </div>

          {/* Expandable Filter Panel */}
          {filterOpen && (
            <div
              id="pub-filter-panel"
              className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 border-b border-[var(--rule)] pb-7 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
            >
              <div className="flex flex-col">
                <label htmlFor="pub-type-select" className="label-mono block">
                  Type
                </label>
                <select
                  id="pub-type-select"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
                  className="mt-2 h-11 w-full cursor-pointer rounded-none border-b border-[var(--rule)] bg-[var(--bg)] text-[16px] font-normal text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none sm:text-[15px]"
                >
                  {TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label htmlFor="pub-year-select" className="label-mono block">
                  Year
                </label>
                <select
                  id="pub-year-select"
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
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

              <div className="flex flex-col">
                <label htmlFor="pub-sort-select" className="label-mono block">
                  Sort
                </label>
                <select
                  id="pub-sort-select"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="mt-2 h-11 w-full cursor-pointer rounded-none border-b border-[var(--rule)] bg-[var(--bg)] text-[16px] font-normal text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none sm:text-[15px]"
                >
                  <option value="newest">Newest first</option>
                  <option value="cited">Most cited</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </div>

              <div className="flex items-end">
                <label
                  htmlFor="pub-oa-checkbox"
                  className="inline-flex h-11 cursor-pointer items-center gap-2.5 text-[15px] font-normal text-[var(--ink)]"
                >
                  <input
                    id="pub-oa-checkbox"
                    type="checkbox"
                    checked={oaOnly}
                    onChange={(e) => setOaOnly(e.target.checked)}
                    className="h-4 w-4 cursor-pointer accent-[var(--accent)]"
                  />
                  <span>Open access only</span>
                </label>
              </div>
            </div>
          )}

          {/* Active filter / search status bar */}
          {isFiltering && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[15px] text-[var(--muted)]">
              <span className="tabular-nums">
                {filtered.length} {filtered.length === 1 ? 'result' : 'results'} across all years
              </span>
              <button
                type="button"
                onClick={handleClear}
                className="link-editorial inline-flex min-h-[44px] cursor-pointer items-center px-1 text-[15px] font-normal"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* 2. MOST CITED (hidden while searching or filtering) */}
        {!isFiltering && (
          <div className="mt-14">
            <h2 className="label-mono mb-6">Most Cited</h2>
            <ol className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              {mostCited.map((pub, idx) => {
                const paperUrl = getPaperUrl(pub);
                return (
                  <li
                    key={`top-${pub.id}`}
                    className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-start gap-x-4 py-5 sm:grid-cols-[2rem_minmax(0,1fr)_auto] sm:gap-x-6"
                  >
                    <span className="pt-1 font-mono text-[13px] tabular-nums text-[var(--muted)]">
                      {idx + 1}.
                    </span>
                    <div className="flex min-w-0 items-start gap-4">
                      <PublicationCover
                        doi={pub.doi}
                        venue={pub.venue}
                        type={pub.type}
                        year={pub.year}
                        alt=""
                        size="sm"
                      />
                      <div className="min-w-0">
                        <h3 className="text-[17px] font-medium leading-[1.45] text-[var(--ink)]">
                          {paperUrl ? (
                            <a
                              href={paperUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="transition-colors hover:text-[var(--accent)] hover:underline hover:decoration-[var(--accent)] hover:underline-offset-4"
                            >
                              {pub.title}
                            </a>
                          ) : (
                            <span>{pub.title}</span>
                          )}
                        </h3>
                        <p className="mt-1 text-[15px] font-normal text-[var(--muted)]">
                          {pub.venue}
                          {pub.year > 0 ? (
                            <>
                              {' · '}
                              <span className="font-mono text-[13px] tabular-nums">{pub.year}</span>
                            </>
                          ) : null}
                        </p>
                      </div>
                    </div>
                    <div className="col-start-2 mt-1.5 font-mono text-[13px] tabular-nums text-[var(--muted)] sm:col-start-3 sm:mt-0 sm:pt-1 sm:text-right">
                      {pub.citedBy.toLocaleString()} citations
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {/* 3. ALL PUBLICATIONS (grouped by year, newest-first; flat when sorted by Most cited) */}
        <div className={isFiltering ? 'mt-10' : 'mt-16'}>
          <h2 className="label-mono mb-8">
            {isFiltering ? 'Matching Publications' : 'All Publications'}
          </h2>

          {filtered.length === 0 ? (
            <div className="border-y border-[var(--rule)] py-16 text-center text-[17px] font-light text-[var(--muted)]">
              No publications match your search or filter.
            </div>
          ) : sortMode === 'cited' ? (
            <ol className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              {filtered.map(renderEntry)}
            </ol>
          ) : (
            <div className="space-y-12">
              {visibleGroups.map(([year, items]) => (
                <section key={year} aria-labelledby={`pub-year-${year}`}>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--ink)] pb-2">
                    <h3
                      id={`pub-year-${year}`}
                      className="text-[24px] font-light tracking-[-0.02em] text-[var(--ink)] tabular-nums sm:text-[28px]"
                    >
                      {year > 0 ? year : 'Undated'}
                    </h3>
                    <span className="font-mono text-[13px] tabular-nums text-[var(--muted)]">
                      {items.length} {items.length === 1 ? 'work' : 'works'}
                    </span>
                  </div>
                  <ol className="divide-y divide-[var(--rule)]">
                    {items.map(renderEntry)}
                  </ol>
                </section>
              ))}

              {!isFiltering && !showEarlier && hiddenYearsCount > 0 && (
                <div className="border-t border-[var(--rule)] pt-8">
                  <button
                    type="button"
                    onClick={() => setShowEarlier(true)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center border border-[var(--rule)] bg-transparent px-5 py-2.5 text-[15px] font-normal text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Show earlier years ({hiddenWorksCount} works across {hiddenYearsCount} years)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
