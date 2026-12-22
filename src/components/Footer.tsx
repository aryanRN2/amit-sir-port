import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[var(--rule)] py-10 text-[15px] font-normal text-[var(--muted)] sm:py-12">
      <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-6 px-4 sm:flex-row sm:items-end sm:px-8">
        <div>
          <p className="text-[var(--ink)]">
            © {new Date().getFullYear()} {PROFILE.honorific} {PROFILE.name} · {PROFILE.department}, {PROFILE.university}.
          </p>
          <p className="mt-1.5 text-[13px] text-[var(--muted)]">
            Data synthesized from BHU Faculty Profile ({PROFILE.identifiers.facultyId}), ORCID ({PROFILE.identifiers.orcid}), OpenAlex, USIEF &amp; Elsevier.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="https://scholar.google.com/citations?user=qR0tCrIAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="link-editorial inline-flex min-h-[44px] items-center"
          >
            Google Scholar
          </a>
          <a
            href={`https://orcid.org/${PROFILE.identifiers.orcid}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link-editorial inline-flex min-h-[44px] items-center"
          >
            ORCID
          </a>
          <a
            href="https://www.researchgate.net/profile/Amit-Kumar-538/research"
            target="_blank"
            rel="noopener noreferrer"
            className="link-editorial inline-flex min-h-[44px] items-center"
          >
            ResearchGate
          </a>
          <a
            href="https://www.bhu.ac.in/site/FacultyProfile/1_152?FA001449"
            target="_blank"
            rel="noopener noreferrer"
            className="link-editorial inline-flex min-h-[44px] items-center"
          >
            BHU Profile
          </a>
        </div>
      </div>
    </footer>
  );
}
