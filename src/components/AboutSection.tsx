import { APPOINTMENTS, EDUCATION, MEMBERSHIPS } from '../data/career';
import { PROFILE } from '../data/profile';
import { OrgLogo } from './OrgLogo';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-[var(--rule)] py-14 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="label-mono">Biography &amp; Career</p>
            <h2 className="mt-3 text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
              Academic Profile
            </h2>
          </div>

          <div className="space-y-14 md:col-span-8">
            <div className="max-w-[60ch] space-y-5 text-[17px] font-light leading-[1.65] text-[var(--ink)]">
              {PROFILE.bioParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="border-t border-[var(--rule)] pt-8">
              <h3 className="label-mono">Research Keywords</h3>
              <p className="mt-4 max-w-[60ch] text-[15px] font-normal leading-[1.8] text-[var(--muted)]">
                {PROFILE.keywords.map((kw, idx) => (
                  <span key={kw}>
                    {idx > 0 && ' · '}
                    <a
                      href={`https://scholar.google.com/citations?view_op=search_authors&hl=en&mauthors=label:${encodeURIComponent(kw.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-editorial text-[var(--muted)] hover:text-[var(--accent)]"
                    >
                      {kw}
                    </a>
                  </span>
                ))}
              </p>
            </div>

            <div className="border-t border-[var(--rule)] pt-8">
              <h3 className="label-mono mb-6">Academic Appointments &amp; Fellowships</h3>
              <ol className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                {APPOINTMENTS.map((entry) => (
                  <li
                    key={`${entry.period}-${entry.organization}`}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="font-mono text-[13px] font-normal tabular-nums text-[var(--muted)] sm:col-span-3">
                      {entry.period}
                    </div>
                    <div className="sm:col-span-9">
                      <h4 className="text-[17px] font-medium text-[var(--ink)]">
                        {entry.role}
                      </h4>
                      <p className="mt-1 flex items-start gap-2.5 text-[15px] font-normal text-[var(--ink)] sm:items-center">
                        <span className="mt-0.5 shrink-0 sm:mt-0">
                          <OrgLogo name={entry.organization} size="sm" />
                        </span>
                        <span className="min-w-0">{entry.organization}</span>
                      </p>
                      {(entry.department || entry.location) && (
                        <p className="mt-0.5 text-[15px] font-normal text-[var(--muted)]">
                          {[entry.department, entry.location].filter(Boolean).join(' · ')}
                        </p>
                      )}
                      {entry.description && (
                        <p className="mt-2.5 max-w-[60ch] text-[15px] font-light leading-[1.6] text-[var(--muted)]">
                          {entry.description}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-[var(--rule)] pt-8">
              <h3 className="label-mono mb-6">Education</h3>
              <ol className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                {EDUCATION.map((entry) => (
                  <li
                    key={`${entry.period}-${entry.organization}`}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="font-mono text-[13px] font-normal tabular-nums text-[var(--muted)] sm:col-span-3">
                      {entry.period}
                    </div>
                    <div className="sm:col-span-9">
                      <h4 className="text-[17px] font-medium text-[var(--ink)]">
                        {entry.role}
                      </h4>
                      <p className="mt-1 flex items-start gap-2.5 text-[15px] font-normal text-[var(--muted)] sm:items-center">
                        <span className="mt-0.5 shrink-0 sm:mt-0">
                          <OrgLogo name={entry.organization} size="sm" />
                        </span>
                        <span className="min-w-0">
                          {entry.organization}
                          {entry.department ? ` · ${entry.department}` : ''}
                          {entry.location ? ` · ${entry.location}` : ''}
                        </span>
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-[var(--rule)] pt-8">
              <h3 className="label-mono mb-6">Global Consortia &amp; Professional Societies</h3>
              <ul className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
                {MEMBERSHIPS.map((m) => (
                  <li
                    key={m.organization}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                  >
                    <span className="flex min-w-0 items-start gap-2.5 text-[15px] font-normal text-[var(--ink)] sm:items-center">
                      <span className="mt-0.5 shrink-0 sm:mt-0">
                        <OrgLogo name={m.organization} size="sm" />
                      </span>
                      <span className="min-w-0">{m.organization}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[13px] font-normal tabular-nums text-[var(--muted)]">
                      {m.role} · {m.since}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
