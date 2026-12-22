import { useState, type MouseEvent } from 'react';
import type { PageRoute } from '../App';
import { PROFILE } from '../data/profile';

interface HeroProps {
  onNavigate: (path: PageRoute) => (e: MouseEvent<HTMLAnchorElement>) => void;
}

interface ResearcherIdRow {
  key: string;
  label: string;
  value: string;
  copyValue: string;
  url?: string;
}

const RESEARCHER_IDS: ResearcherIdRow[] = [
  {
    key: 'faculty',
    label: 'BHU Faculty ID',
    value: PROFILE.identifiers.facultyId,
    copyValue: PROFILE.identifiers.facultyId,
    url: 'https://www.bhu.ac.in/site/FacultyProfile/1_152?FA001449',
  },
  {
    key: 'orcid',
    label: 'ORCID',
    value: PROFILE.identifiers.orcid,
    copyValue: PROFILE.identifiers.orcid,
    url: `https://orcid.org/${PROFILE.identifiers.orcid}`,
  },
  {
    key: 'wos',
    label: 'ResearcherID (Web of Science)',
    value: PROFILE.identifiers.researcherId,
    copyValue: PROFILE.identifiers.researcherId,
    url: `https://www.webofscience.com/wos/author/record/${PROFILE.identifiers.researcherId}`,
  },
  {
    key: 'scopus',
    label: 'Scopus Author ID',
    value: PROFILE.identifiers.scopusIds.join(', '),
    copyValue: PROFILE.identifiers.scopusIds[0],
    url: `https://www.scopus.com/inward/authorDetails.url?authorID=${PROFILE.identifiers.scopusIds[0]}&partnerID=MN8TOARS`,
  },
  {
    key: 'scholar',
    label: 'Google Scholar ID',
    value: PROFILE.identifiers.googleScholarId,
    copyValue: PROFILE.identifiers.googleScholarId,
    url: `https://scholar.google.com/citations?user=${PROFILE.identifiers.googleScholarId}&hl=en`,
  },
  {
    key: 'openalex',
    label: 'OpenAlex ID',
    value: PROFILE.identifiers.openAlexId,
    copyValue: PROFILE.identifiers.openAlexId,
    url: `https://openalex.org/authors/${PROFILE.identifiers.openAlexId}`,
  },
  {
    key: 'fulbright',
    label: 'Fulbright (USIEF)',
    value: 'Fellow #12904',
    copyValue: '12904',
    url: 'https://www.usief.org.in/scholar-profile/scholarprofiledetails.aspx?fellowid=12904',
  },
  {
    key: 'loop',
    label: 'Frontiers Loop',
    value: PROFILE.identifiers.loopProfileId,
    copyValue: PROFILE.identifiers.loopProfileId,
    url: `https://loop.frontiersin.org/people/${PROFILE.identifiers.loopProfileId}/overview`,
  },
  {
    key: 'sciprofiles',
    label: 'SciProfiles',
    value: PROFILE.identifiers.sciProfilesId,
    copyValue: PROFILE.identifiers.sciProfilesId,
    url: `https://sciprofiles.com/profile/${PROFILE.identifiers.sciProfilesId}`,
  },
  {
    key: 'email',
    label: 'Primary Email',
    value: PROFILE.primaryEmail,
    copyValue: PROFILE.primaryEmail,
    url: `mailto:${PROFILE.primaryEmail}`,
  },
];

const SCHOLAR_INTERESTS = [
  { label: 'Urban Science', url: 'https://scholar.google.com/citations?view_op=search_authors&hl=en&mauthors=label:urban_science' },
  { label: 'Landscape Ecology', url: 'https://scholar.google.com/citations?view_op=search_authors&hl=en&mauthors=label:landscape_ecology' },
  { label: 'Hazard-Risk Reduction', url: 'https://scholar.google.com/citations?view_op=search_authors&hl=en&mauthors=label:hazard_risk_reduction' },
  { label: 'Remote Sensing & GIS', url: 'https://scholar.google.com/citations?view_op=search_authors&hl=en&mauthors=label:remote_sensing_gis' },
];

export function Hero({ onNavigate }: HeroProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section id="top" className="border-b border-[var(--rule)]">
      <div className="mx-auto max-w-[1120px] px-4 pb-12 pt-7 sm:px-8 sm:pb-16 sm:pt-12">
        {/* Hero: Name + top-aligned plain portrait side-by-side on both mobile and desktop */}
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-5 md:grid-cols-12 md:gap-x-8 md:gap-y-0">
          <div className="min-w-0 md:col-span-8">
            <h1
              className="font-light text-[var(--ink)]"
              style={{
                fontSize: 'clamp(36px, 5vw, 72px)',
                lineHeight: 1.02,
                letterSpacing: '-0.04em',
              }}
            >
              {PROFILE.honorific} {PROFILE.name}
            </h1>

            <p className="mt-3 text-[16px] font-normal leading-[1.4] tracking-[-0.01em] text-[var(--muted)] sm:mt-4 sm:text-[19px] md:text-[21px]">
              Professor of Geography,{' '}
              <a
                href="https://www.bhu.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial text-[var(--muted)] hover:text-[var(--accent)]"
              >
                {PROFILE.university}
              </a>
            </p>
          </div>

          <div className="md:col-span-4 md:row-span-2 md:justify-self-end">
            <img
              src={PROFILE.photoUrl}
              alt="Portrait of Prof. Amit Kumar"
              className="block aspect-[4/5] w-[96px] object-cover object-top sm:w-[140px] md:w-[220px]"
            />
          </div>

          <div className="col-span-2 min-w-0 md:col-span-8">
            <p className="max-w-[60ch] text-[16px] font-light leading-[1.6] text-[var(--ink)] sm:mt-5 sm:text-[17px] sm:leading-[1.65]">
              {PROFILE.tagline}
            </p>

            {/* Quiet line of affiliations (clickable) */}
            <p className="mt-4 text-[14px] font-normal leading-[1.55] text-[var(--muted)] sm:mt-5 sm:text-[15px] sm:leading-[1.6]">
              <a
                href="https://www.bhu.ac.in/site/FacultyProfile/1_152?FA001449"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial text-[var(--muted)] hover:text-[var(--accent)]"
              >
                Department of Geography, Institute of Science
              </a>
              {' · '}
              <a
                href="https://www.usief.org.in/scholar-profile/scholarprofiledetails.aspx?fellowid=12904"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial text-[var(--muted)] hover:text-[var(--accent)]"
              >
                Fulbright-Nehru Fellow
              </a>
              {' · '}
              <a
                href="https://www.isrs-india.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial text-[var(--muted)] hover:text-[var(--accent)]"
              >
                President, ISRS Varanasi
              </a>
            </p>

            {/* Google Scholar clickable research interest links */}
            <p className="mt-2.5 text-[14px] font-normal leading-[1.6] text-[var(--muted)] sm:text-[15px]">
              {SCHOLAR_INTERESTS.map((interest, idx) => (
                <span key={interest.label}>
                  {idx > 0 && ' · '}
                  <a
                    href={interest.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-editorial"
                  >
                    {interest.label}
                  </a>
                </span>
              ))}
            </p>

            {/* Actions: solid green Publications button + underlined text links */}
            <nav
              aria-label="Profile links"
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-normal sm:mt-6 sm:gap-x-6 sm:gap-y-3"
            >
              <a
                href="/publications"
                onClick={onNavigate('/publications')}
                className="inline-flex min-h-[44px] items-center bg-[var(--accent)] px-5 py-2.5 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
              >
                Publications
              </a>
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
              <a
                href={`mailto:${PROFILE.primaryEmail}`}
                className="link-editorial inline-flex min-h-[44px] items-center"
              >
                Email
              </a>
            </nav>
          </div>
        </div>

        {/* Statistics row — visible above the fold at 1440×800 */}
        <div
          aria-label="Key academic statistics"
          className="mt-10 grid grid-cols-2 border-y border-[var(--rule)] sm:grid-cols-3 lg:grid-cols-6"
        >
          {PROFILE.highlights.map((item, idx) => (
            <div
              key={item.label}
              className={`min-w-0 py-4 pr-3 sm:py-5 sm:pr-4 ${
                idx >= 2 ? 'border-t border-[var(--rule)] lg:border-t-0' : ''
              } ${idx === 2 ? 'sm:border-t-0' : ''} ${
                idx % 2 === 1 ? 'border-l border-[var(--rule)] pl-3 sm:border-l-0 sm:pl-0' : ''
              } ${
                idx % 3 !== 0 ? 'sm:border-l sm:border-[var(--rule)] sm:pl-4' : 'sm:border-l-0 sm:pl-0'
              } ${
                idx > 0 ? 'lg:border-l lg:border-[var(--rule)] lg:pl-4' : 'lg:border-l-0 lg:pl-0'
              }`}
            >
              <div className="whitespace-nowrap tabular-nums text-[20px] font-light leading-none tracking-[-0.03em] text-[var(--ink)] sm:text-[26px]">
                {item.value}
              </div>
              <div className="label-mono mt-2.5 break-words" style={{ letterSpacing: '0.05em' }}>
                {item.label}
              </div>
              <div className="mt-1 text-[13px] font-normal leading-[1.4] text-[var(--muted)]">
                {item.sublabel}
              </div>
            </div>
          ))}
        </div>

        {/* Researcher IDs — simple two-column list with >=44px Copy buttons */}
        <div className="mt-12">
          <h2 className="label-mono mb-4">Researcher Identifiers</h2>

          <dl className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {RESEARCHER_IDS.map((row) => (
              <div
                key={row.key}
                className="flex flex-col gap-0.5 border-b border-[var(--rule)] py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-x-4 sm:py-1"
              >
                <dt className="text-[14px] font-normal text-[var(--muted)] sm:text-[15px]">
                  {row.label}
                </dt>
                <dd className="flex min-w-0 items-center justify-between gap-2 sm:justify-end">
                  {row.url ? (
                    <a
                      href={row.url}
                      target={row.url.startsWith('mailto:') ? undefined : '_blank'}
                      rel={row.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="link-editorial min-w-0 break-all font-mono text-[13px] font-normal tabular-nums sm:break-normal"
                    >
                      {row.value}
                    </a>
                  ) : (
                    <span className="min-w-0 break-all font-mono text-[13px] font-normal tabular-nums text-[var(--ink)] sm:break-normal">
                      {row.value}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleCopy(row.key, row.copyValue)}
                    aria-label={`Copy ${row.label}`}
                    className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center px-2 text-[13px] font-normal text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    {copiedKey === row.key ? 'Copied' : 'Copy'}
                  </button>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
