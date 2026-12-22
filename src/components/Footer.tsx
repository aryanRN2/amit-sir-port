import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-500 dark:border-slate-800 dark:bg-[#090e14] dark:text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-medium text-slate-700 dark:text-slate-300">
            © {new Date().getFullYear()} {PROFILE.honorific} {PROFILE.name} · {PROFILE.department}, {PROFILE.university}.
          </p>
          <p className="mt-0.5 text-[11px]">
            Data synthesized from BHU Faculty Profile ({PROFILE.identifiers.facultyId}), ORCID ({PROFILE.identifiers.orcid}), OpenAlex, USIEF &amp; Elsevier.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 font-medium">
          <a
            href="https://scholar.google.com/citations?user=qR0tCrIAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-forest-700 dark:hover:text-forest-300"
          >
            Google Scholar
          </a>
          <a
            href={`https://orcid.org/${PROFILE.identifiers.orcid}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-forest-700 dark:hover:text-forest-300"
          >
            ORCID
          </a>
          <a
            href="https://www.researchgate.net/profile/Amit-Kumar-538/research"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-forest-700 dark:hover:text-forest-300"
          >
            ResearchGate
          </a>
          <a
            href="https://www.bhu.ac.in/site/FacultyProfile/1_152?FA001449"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-forest-700 dark:hover:text-forest-300"
          >
            BHU Profile
          </a>
        </div>
      </div>
    </footer>
  );
}
