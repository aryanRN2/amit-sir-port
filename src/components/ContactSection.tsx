import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin } from 'lucide-react';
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
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[1.05fr_0.95fr] dark:border-slate-800 dark:bg-[#0f1621]">
          <div>
            <p className="text-xs font-bold tracking-widest text-forest-700 uppercase dark:text-forest-400">
              Correspondence &amp; Collaboration
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Get in Touch
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Open to international research collaborations, Earth observation consortia, invited lectures, and prospective Ph.D. / postdoctoral inquiries in Geography, Remote Sensing, GIS, and Landscape Ecology.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest-50 text-forest-700 dark:bg-forest-950/70 dark:text-forest-300">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                    Office Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {PROFILE.postalAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest-50 text-forest-700 dark:bg-forest-950/70 dark:text-forest-300">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                    Verified Email Addresses
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${PROFILE.primaryEmail}`}
                      className="font-mono text-sm font-semibold text-forest-700 hover:underline dark:text-forest-300"
                    >
                      {PROFILE.primaryEmail}
                    </a>
                    <span className="rounded bg-forest-100 px-1.5 py-0.5 text-[10px] font-bold text-forest-800 dark:bg-forest-950 dark:text-forest-300">
                      Primary
                    </span>
                    <button
                      type="button"
                      onClick={() => copy(PROFILE.primaryEmail)}
                      aria-label="Copy primary email"
                      className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-200 px-2 py-0.5 text-[10px] font-medium text-slate-600 hover:border-forest-500 dark:border-slate-700 dark:text-slate-300"
                    >
                      {copiedEmail === PROFILE.primaryEmail ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                      {copiedEmail === PROFILE.primaryEmail ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  {PROFILE.secondaryEmails.map((s) => (
                    <div key={s.email} className="flex flex-wrap items-center gap-2 text-xs">
                      <a
                        href={`mailto:${s.email}`}
                        className="font-mono text-slate-700 hover:text-forest-700 hover:underline dark:text-slate-300"
                      >
                        {s.email}
                      </a>
                      <span className="text-slate-500 dark:text-slate-400">({s.label})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Academic Directory */}
          <div className="rounded-2xl border border-slate-200/90 bg-stone-50/70 p-6 dark:border-slate-800 dark:bg-slate-900/50">
            <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-white">
              Academic Profiles &amp; Directories
            </h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {PROFILE.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs transition-colors hover:border-forest-500 dark:border-slate-700/70 dark:bg-[#0f1621] dark:hover:border-forest-400"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900 group-hover:text-forest-700 dark:text-white dark:group-hover:text-forest-300">
                      {link.label}
                    </div>
                    {link.value && (
                      <div className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {link.value}
                      </div>
                    )}
                  </div>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-forest-700 dark:group-hover:text-forest-300"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
