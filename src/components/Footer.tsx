import { useState, type MouseEvent } from 'react';
import { Check, Copy, Landmark } from 'lucide-react';
import type { PageRoute } from '../App';
import { PROFILE } from '../data/profile';
import { GoogleScholarIcon, OrcidIcon, ResearchGateIcon } from './ProfileIcons';

interface FooterProps {
  currentRoute: PageRoute;
  onNavigate: (path: PageRoute) => (e: MouseEvent<HTMLAnchorElement>) => void;
}

const FOOTER_NAV_ITEMS: { path: PageRoute; label: string }[] = [
  { path: '/', label: 'Home' },
  { path: '/research', label: 'Research' },
  { path: '/projects', label: 'Projects' },
  { path: '/publications', label: 'Publications' },
  { path: '/teaching', label: 'Teaching' },
  { path: '/awards', label: 'Awards' },
  { path: '/contact', label: 'Contact' },
];

interface FooterIdentifier {
  key: string;
  label: string;
  value: string;
  url: string;
}

const FOOTER_IDENTIFIERS: FooterIdentifier[] = [
  {
    key: 'faculty',
    label: 'BHU',
    value: PROFILE.identifiers.facultyId,
    url: 'https://www.bhu.ac.in/site/FacultyProfile/1_152?FA001449',
  },
  {
    key: 'orcid',
    label: 'ORCID',
    value: PROFILE.identifiers.orcid,
    url: `https://orcid.org/${PROFILE.identifiers.orcid}`,
  },
  {
    key: 'researcherId',
    label: 'WoS',
    value: PROFILE.identifiers.researcherId,
    url: `https://www.webofscience.com/wos/author/record/${PROFILE.identifiers.researcherId}`,
  },
];

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy copy fallback
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function Footer({ currentRoute, onNavigate }: FooterProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (!ok) return;
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 1800);
  };

  return (
    <footer className="border-t border-[var(--rule)] py-8 text-[14px] font-normal text-[var(--muted)] sm:py-10">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        {/* Minimal dot-separated page navigation */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[var(--rule)] pb-6 font-mono text-[13px] tracking-[0.02em] sm:gap-x-4"
        >
          {FOOTER_NAV_ITEMS.map((item, idx) => {
            const active = currentRoute === item.path;
            return (
              <span key={item.path} className="inline-flex items-center gap-3 sm:gap-4">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[var(--rule)]">
                    ·
                  </span>
                )}
                <a
                  href={item.path}
                  onClick={onNavigate(item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[40px] items-center transition-colors ${
                    active
                      ? 'text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-4'
                      : 'text-[var(--muted)] hover:text-[var(--accent)] hover:underline hover:decoration-[var(--accent)] hover:underline-offset-4'
                  }`}
                >
                  {item.label}
                </a>
              </span>
            );
          })}
        </nav>

        {/* Quiet inline copyable Researcher IDs */}
        <dl className="flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-[var(--rule)] py-6">
          {FOOTER_IDENTIFIERS.map((item) => {
            const isCopied = copiedKey === item.key;
            return (
              <div key={item.key} className="inline-flex items-center gap-2">
                <dt className="font-mono text-[12px] uppercase tracking-[0.05em] text-[var(--muted)]">
                  {item.label}
                </dt>
                <dd className="inline-flex items-center gap-1">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-editorial font-mono text-[13px] font-normal tabular-nums"
                  >
                    {item.value}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.key, item.value)}
                    aria-label={`Copy ${item.label} ID`}
                    aria-live="polite"
                    className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1 px-1.5 font-mono text-[12px] transition-colors ${
                      isCopied
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--muted)] hover:text-[var(--accent)]'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="flex flex-col justify-between gap-4 pt-6 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <p className="text-[15px] text-[var(--ink)]">
              © {new Date().getFullYear()} {PROFILE.honorific} {PROFILE.name}
            </p>
            <address className="not-italic text-[14px] text-[var(--muted)]">
              Department of Geography, Institute of Science, Banaras Hindu University, Varanasi – 221005, India
            </address>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[14px]">
            <a
              href="https://scholar.google.com/citations?user=qR0tCrIAAAAJ"
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial inline-flex min-h-[44px] items-center gap-1.5"
            >
              <GoogleScholarIcon className="h-[15px] w-[15px]" />
              <span>Google Scholar</span>
            </a>
            <a
              href={`https://orcid.org/${PROFILE.identifiers.orcid}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial inline-flex min-h-[44px] items-center gap-1.5"
            >
              <OrcidIcon className="h-[15px] w-[15px]" />
              <span>ORCID</span>
            </a>
            <a
              href="https://www.researchgate.net/profile/Amit-Kumar-538/research"
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial inline-flex min-h-[44px] items-center gap-1.5"
            >
              <ResearchGateIcon className="h-[15px] w-[16px]" />
              <span>ResearchGate</span>
            </a>
            <a
              href="https://www.bhu.ac.in/site/FacultyProfile/1_152?FA001449"
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial inline-flex min-h-[44px] items-center gap-1.5"
            >
              <Landmark className="h-[14px] w-[14px] shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span>BHU Profile</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
