import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/profile';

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

export function Footer() {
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
        {/* Quiet inline copyable Researcher IDs */}
        <dl className="flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-[var(--rule)] pb-6">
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

        <div className="space-y-1 pt-6">
          <p className="text-[15px] text-[var(--ink)]">
            © {new Date().getFullYear()} {PROFILE.honorific} {PROFILE.name}
          </p>
          <address className="not-italic text-[14px] text-[var(--muted)]">
            Department of Geography, Institute of Science, Banaras Hindu University, Varanasi – 221005, India
          </address>
        </div>
      </div>
    </footer>
  );
}
