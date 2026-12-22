import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.primaryEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="top"
      className="bg-topo-pattern relative overflow-x-clip border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          {/* Left Column: Identity & Narrative */}
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-800 dark:border-forest-800/70 dark:bg-forest-950/70 dark:text-forest-300">
                <span className="h-2 w-2 rounded-full bg-saffron-500" aria-hidden="true" />
                {PROFILE.department} · {PROFILE.institute}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron-500/30 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 dark:border-saffron-500/30 dark:bg-amber-950/40 dark:text-amber-300">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Fulbright-Nehru Fellow
              </span>
            </div>

            <h1 className="font-serif text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {PROFILE.honorific} {PROFILE.name}
            </h1>

            <p className="mt-2 text-lg font-medium text-forest-800 sm:text-xl dark:text-forest-300">
              {PROFILE.designation}, {PROFILE.university}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
              {PROFILE.tagline}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {PROFILE.shortAffiliation}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-forest-700 dark:text-forest-400" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[13px] font-medium text-slate-700 transition-colors hover:text-forest-700 dark:text-slate-300 dark:hover:text-forest-300"
                title="Click to copy email address"
              >
                <Mail className="h-4 w-4 text-forest-700 dark:text-forest-400" aria-hidden="true" />
                {PROFILE.primaryEmail}
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 opacity-60" />
                )}
              </button>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href="#publications"
                className="inline-flex items-center gap-2 rounded-xl bg-forest-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-forest-800 dark:bg-forest-700 dark:hover:bg-forest-800"
              >
                Explore 185 Publications
              </a>
              <a
                href="https://scholar.google.com/citations?user=qR0tCrIAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-forest-500 hover:text-forest-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-forest-400 dark:hover:text-forest-300"
              >
                Google Scholar
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`https://orcid.org/${PROFILE.identifiers.orcid}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-forest-500 hover:text-forest-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-forest-400 dark:hover:text-forest-300"
              >
                ORCID
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.researchgate.net/profile/Amit-Kumar-538/research"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-forest-500 hover:text-forest-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-forest-400 dark:hover:text-forest-300"
              >
                ResearchGate
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.bhu.ac.in/site/FacultyProfile/1_152?FA001449"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-200/70 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                BHU Profile
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Portrait & Academic IDs Card */}
          <aside
            aria-label="Academic portrait and persistent identifiers"
            className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-md shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0f1621]"
          >
            <div className="flex items-center gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
              {PROFILE.photoUrl ? (
                <img
                  src={PROFILE.photoUrl}
                  alt="Portrait of Prof. Amit Kumar"
                  className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top shadow-sm ring-2 ring-forest-600/20"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-forest-700 via-forest-800 to-amber-700 font-serif text-3xl font-bold text-white shadow-sm ring-2 ring-forest-600/20"
                >
                  {PROFILE.photoFallback}
                </div>
              )}
              <div className="min-w-0">
                <p className="font-serif text-lg font-semibold text-slate-900 dark:text-white">
                  {PROFILE.honorific} {PROFILE.name}
                </p>
                <p className="text-xs font-medium text-forest-700 dark:text-forest-300">
                  Professor of Geography
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Banaras Hindu University · Varanasi
                </p>
              </div>
            </div>

            <dl className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">BHU Faculty ID</dt>
                <dd className="font-mono font-medium text-slate-900 dark:text-slate-100">
                  {PROFILE.identifiers.facultyId}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">ORCID</dt>
                <dd>
                  <a
                    href={`https://orcid.org/${PROFILE.identifiers.orcid}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-medium text-forest-700 hover:underline dark:text-forest-300"
                  >
                    {PROFILE.identifiers.orcid}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">ResearcherID (WoS)</dt>
                <dd>
                  <a
                    href={`https://www.webofscience.com/wos/author/record/${PROFILE.identifiers.researcherId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-medium text-forest-700 hover:underline dark:text-forest-300"
                  >
                    {PROFILE.identifiers.researcherId}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Scopus Author ID</dt>
                <dd>
                  <a
                    href={`https://www.scopus.com/inward/authorDetails.url?authorID=${PROFILE.identifiers.scopusIds[0]}&partnerID=MN8TOARS`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-medium text-forest-700 hover:underline dark:text-forest-300"
                  >
                    {PROFILE.identifiers.scopusIds[0]}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">OpenAlex ID</dt>
                <dd>
                  <a
                    href={`https://openalex.org/authors/${PROFILE.identifiers.openAlexId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-medium text-forest-700 hover:underline dark:text-forest-300"
                  >
                    {PROFILE.identifiers.openAlexId}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Fulbright (USIEF)</dt>
                <dd>
                  <a
                    href="https://www.usief.org.in/scholar-profile/scholarprofiledetails.aspx?fellowid=12904"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-medium text-amber-700 hover:underline dark:text-amber-300"
                  >
                    Fellow #12904
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        {/* Highlights Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-12 lg:grid-cols-6">
          {PROFILE.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200/90 bg-white/95 p-4 shadow-2xs backdrop-blur-sm dark:border-slate-800 dark:bg-[#0f1621]/95"
            >
              <div className="font-serif text-2xl font-bold tracking-tight text-forest-700 sm:text-[1.7rem] dark:text-forest-400">
                {item.value}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {item.label}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                {item.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
