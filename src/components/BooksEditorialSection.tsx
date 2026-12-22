import { BookMarked, ExternalLink, FileCheck2, Newspaper } from 'lucide-react';
import {
  EDITED_BOOKS,
  EDITORIAL_ROLES,
  PEER_REVIEW_SUMMARY,
  TOP_PEER_REVIEW_VENUES,
} from '../data/booksAndEditorial';

export function BooksEditorialSection() {
  return (
    <section
      id="editorial"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0c121a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-forest-700 uppercase dark:text-forest-400">
            Scholarly Leadership
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl dark:text-white">
            Edited Books, Editorial Boards &amp; Peer Review
          </h2>
        </div>

        {/* Edited Books */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {EDITED_BOOKS.map((book) => (
            <article
              key={book.isbnPrint}
              className="flex flex-col rounded-2xl border border-slate-200 bg-gradient-to-br from-stone-50 to-white p-6 shadow-2xs dark:border-slate-800 dark:from-[#0f1621] dark:to-[#121c29]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800/60">
                  <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                  {book.publisher} · {book.year}
                </div>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Edited Volume
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-slate-900 dark:text-white">
                {book.title}
              </h3>

              <p className="mt-2 text-xs font-medium text-forest-800 dark:text-forest-300">
                Editors: {book.editors}
              </p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {book.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-xs dark:border-slate-800">
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  ISBN: {book.isbnPrint}
                  {book.isbnEbook && <span className="ml-2">· eBook: {book.isbnEbook}</span>}
                </div>
                <a
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-forest-700 hover:underline dark:text-forest-400"
                >
                  Publisher Page
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Editorial Boards & Peer Review */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-2xl border border-slate-200 bg-stone-50/70 p-6 dark:border-slate-800 dark:bg-[#0f1621]">
            <div className="flex items-center gap-2">
              <Newspaper className="h-5 w-5 text-forest-700 dark:text-forest-400" aria-hidden="true" />
              <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
                Editorial Board &amp; Leadership Roles
              </h3>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {EDITORIAL_ROLES.map((role) => (
                <div
                  key={`${role.journal}-${role.role}`}
                  className="rounded-xl border border-slate-200/90 bg-white p-4 dark:border-slate-700/70 dark:bg-slate-900/70"
                >
                  <span className="font-mono text-[10px] font-bold tracking-wide text-forest-700 uppercase dark:text-forest-400">
                    {role.role}
                  </span>
                  <h4 className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {role.journal}
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {role.publisher}
                    {role.section ? ` · ${role.section}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-stone-50/70 p-6 dark:border-slate-800 dark:bg-[#0f1621]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-5 w-5 text-forest-700 dark:text-forest-400" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
                  Peer Review Record
                </h3>
              </div>
              <span className="rounded-full bg-forest-100 px-2.5 py-0.5 font-mono text-xs font-bold text-forest-800 dark:bg-forest-950 dark:text-forest-300">
                {PEER_REVIEW_SUMMARY.totalReviews} Reviews
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              {PEER_REVIEW_SUMMARY.totalReviews} verified manuscript reviews completed across{' '}
              <strong>{PEER_REVIEW_SUMMARY.totalJournals} international journals</strong> ({PEER_REVIEW_SUMMARY.source}).
            </p>

            {TOP_PEER_REVIEW_VENUES.length > 0 && (
              <>
                <ul className="mt-4 divide-y divide-slate-200/80 text-xs dark:divide-slate-800">
                  {TOP_PEER_REVIEW_VENUES.slice(0, 8).map((v) => (
                    <li key={v.issn} className="flex items-center justify-between gap-2 py-2">
                      <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                        {v.journal}
                      </span>
                      <span className="shrink-0 rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-forest-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-forest-300 dark:ring-slate-700">
                        {v.count}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
                  Showing top 8 venues ({TOP_PEER_REVIEW_VENUES.slice(0, 8).reduce((s, v) => s + v.count, 0)} reviews) · plus{' '}
                  {PEER_REVIEW_SUMMARY.totalReviews - TOP_PEER_REVIEW_VENUES.slice(0, 8).reduce((s, v) => s + v.count, 0)} more across {PEER_REVIEW_SUMMARY.totalJournals - 8} other journals.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
