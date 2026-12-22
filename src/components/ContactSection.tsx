import { useState } from 'react';
import { PROFILE } from '../data/profile';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const copy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 1800);
    } catch {
      setCopiedEmail(null);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-14 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="label-mono">Correspondence</p>
            <h2 className="mt-3 text-[28px] font-light leading-[1.15] tracking-[-0.025em] text-[var(--ink)] sm:text-[34px]">
              Contact
            </h2>
            <p className="mt-4 max-w-[44ch] text-[17px] font-light leading-[1.65] text-[var(--muted)]">
              Open to international research collaborations, Earth observation consortia, invited lectures, and prospective Ph.D. / postdoctoral inquiries in Geography, Remote Sensing, GIS, and Landscape Ecology.
            </p>
          </div>

          <div className="space-y-10 md:col-span-7">
            <div className="border-t border-[var(--rule)] pt-5">
              <h3 className="label-mono">Office Address</h3>
              <p className="mt-2.5 max-w-[52ch] text-[17px] font-normal leading-[1.6] text-[var(--ink)]">
                {PROFILE.postalAddress}
              </p>
            </div>

            <div className="border-t border-[var(--rule)] pt-5">
              <h3 className="label-mono mb-3">Email</h3>
              <ul className="divide-y divide-[var(--rule)]">
                <li className="flex items-center justify-between gap-2 py-1">
                  <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <a
                      href={`mailto:${PROFILE.primaryEmail}`}
                      className="link-editorial inline-flex min-h-[44px] min-w-0 items-center break-all font-mono text-[15px] font-normal sm:break-normal"
                    >
                      {PROFILE.primaryEmail}
                    </a>
                    <span className="text-[13px] text-[var(--muted)]">Primary</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(PROFILE.primaryEmail)}
                    className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center px-2 text-[15px] font-normal text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    {copiedEmail === PROFILE.primaryEmail ? 'Copied' : 'Copy'}
                  </button>
                </li>
                {PROFILE.secondaryEmails.map((s) => (
                  <li key={s.email} className="flex items-center justify-between gap-2 py-1">
                    <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
                      <a
                        href={`mailto:${s.email}`}
                        className="link-editorial inline-flex min-h-[44px] min-w-0 items-center break-all font-mono text-[15px] font-normal sm:break-normal"
                      >
                        {s.email}
                      </a>
                      <span className="text-[13px] text-[var(--muted)]">{s.label}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copy(s.email)}
                      className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center px-2 text-[15px] font-normal text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                    >
                      {copiedEmail === s.email ? 'Copied' : 'Copy'}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--rule)] pt-5">
              <h3 className="label-mono mb-4">Profiles &amp; Directories</h3>
              <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {PROFILE.links.map((link, idx) => (
                  <li
                    key={link.label}
                    className={`flex flex-wrap items-center justify-between gap-x-4 border-b border-[var(--rule)] py-1 ${
                      idx === PROFILE.links.length - 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-editorial inline-flex min-h-[44px] items-center text-[15px] font-normal"
                    >
                      {link.label}
                    </a>
                    {link.value && (
                      <span className="font-mono text-[13px] tabular-nums text-[var(--muted)]">
                        {link.value}
                      </span>
                    )}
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
