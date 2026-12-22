import {
  EDITED_BOOKS,
  EDITORIAL_ROLES,
  PEER_REVIEW_SUMMARY,
  TOP_PEER_REVIEW_VENUES,
} from '../data/booksAndEditorial';
import { OrgLogo } from './OrgLogo';
import { BOOK_COVER_BY_ISBN, PublicationCover } from './PublicationCover';

export function BooksEditorialSection() {
  const shownCount = TOP_PEER_REVIEW_VENUES.slice(0, 8).reduce((s, v) => s + v.count, 0);

  return (
    <section id="editorial" className="scroll-mt-20 border-b border-[var(--rule)] py-14 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <p className="label-mono">Scholarly Leadership</p>
        <h2 className="mt-3 text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
          Edited Books, Editorial Boards &amp; Peer Review
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-12 border-t border-[var(--rule)] pt-10 md:grid-cols-2 md:gap-10">
          {EDITED_BOOKS.map((book) => (
            <article key={book.isbnPrint} className="flex flex-col">
              <div className="flex items-start gap-5">
                <a
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 transition-opacity hover:opacity-85"
                >
                  <PublicationCover
                    src={BOOK_COVER_BY_ISBN[book.isbnPrint]}
                    alt={`Cover of ${book.title}`}
                    type="book"
                    size="lg"
                  />
                </a>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.06em] text-[var(--muted)]">
                    <OrgLogo name={book.publisher} size="sm" />
                    <span>{book.publisher} · {book.year} · Edited Volume</span>
                  </p>
                  <h3 className="mt-2.5 text-[21px] font-medium leading-[1.3] tracking-[-0.015em] text-[var(--ink)]">
                    {book.title}
                  </h3>
                  <p className="mt-2 text-[15px] font-normal text-[var(--muted)]">
                    {book.editors}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-[54ch] flex-1 text-[17px] font-light leading-[1.65] text-[var(--ink)]">
                {book.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-4">
                <span className="font-mono text-[13px] tabular-nums text-[var(--muted)]">
                  ISBN {book.isbnPrint}
                  {book.isbnEbook ? ` · eBook ${book.isbnEbook}` : ''}
                </span>
                <a
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial inline-flex min-h-[44px] items-center text-[15px] font-normal"
                >
                  Publisher page
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-[var(--rule)] pt-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h3 className="label-mono mb-6">Editorial Board &amp; Leadership Roles</h3>
            <ul className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
              {EDITORIAL_ROLES.map((role) => (
                <li key={`${role.journal}-${role.role}`} className="py-4">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h4 className="text-[17px] font-medium text-[var(--ink)]">
                      {role.journal}
                    </h4>
                    <span className="shrink-0 font-mono text-[13px] text-[var(--muted)]">
                      {role.role}
                    </span>
                  </div>
                  <p className="mt-1 flex items-start gap-2 text-[15px] font-normal text-[var(--muted)] sm:items-center">
                    <span className="mt-0.5 shrink-0 sm:mt-0">
                      <OrgLogo name={role.publisher} size="sm" />
                    </span>
                    <span className="min-w-0">
                      {role.publisher}
                      {role.section ? ` · ${role.section}` : ''}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-[var(--rule)] lg:pl-10">
            <h3 className="label-mono mb-2">Peer Review Venues</h3>
            <p className="mb-6 text-[15px] font-light text-[var(--muted)]">
              Top reviewed journals from {PEER_REVIEW_SUMMARY.source} ({PEER_REVIEW_SUMMARY.totalJournals} journals total).
            </p>
            <ul className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
              {TOP_PEER_REVIEW_VENUES.slice(0, 8).map((v) => (
                <li key={v.issn} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="text-[15px] font-normal text-[var(--ink)]">
                    {v.journal}
                  </span>
                  <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--muted)]">
                    {v.count}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-[13px] tabular-nums text-[var(--muted)]">
              Showing top 8 venues ({shownCount}) · remaining across {PEER_REVIEW_SUMMARY.totalJournals - 8} other journals
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
