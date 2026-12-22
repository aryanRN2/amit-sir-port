interface IconProps {
  className?: string;
}

/**
 * Monochrome circular "G" badge matching the Google Scholar icon style.
 */
export function GoogleScholarIcon({ className = 'h-[16px] w-[16px]' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`${className} shrink-0`}
    >
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path
        d="M12.2 10.6v2.8h3.9c-.17 1-.7 1.85-1.5 2.4-.72.48-1.62.73-2.6.73-2.06 0-3.8-1.4-4.42-3.28a4.6 4.6 0 0 1 0-2.98C8.2 8.4 9.94 7 12 7c1.18 0 2.23.4 3.06 1.2l2.14-2.14C15.86 4.82 14.08 4.1 12 4.1 8.83 4.1 6.1 5.92 4.78 8.56a7.9 7.9 0 0 0 0 6.88C6.1 18.08 8.83 19.9 12 19.9c2.13 0 3.92-.7 5.23-1.92 1.49-1.38 2.35-3.4 2.35-5.82 0-.55-.05-1.08-.14-1.56H12.2Z"
        fill="var(--bg)"
      />
    </svg>
  );
}

/**
 * Official monochrome circular ORCID "iD" badge.
 */
export function OrcidIcon({ className = 'h-[16px] w-[16px]' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`${className} shrink-0`}
    >
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path
        d="M8.6 7.35a1.05 1.05 0 1 1-2.1 0 1.05 1.05 0 0 1 2.1 0ZM6.75 9.45h1.6v7.4h-1.6v-7.4Zm4.25 0h3.35c2.95 0 4.65 1.45 4.65 3.7 0 2.3-1.7 3.7-4.65 3.7H11v-7.4Zm1.6 1.45v4.5h1.6c2.05 0 3.15-.85 3.15-2.25 0-1.4-1.1-2.25-3.15-2.25h-1.6Z"
        fill="var(--bg)"
      />
    </svg>
  );
}

/**
 * Monochrome ResearchGate "R^G" serif mark rendered with vector geometry.
 */
export function ResearchGateIcon({ className = 'h-[16px] w-[17px]' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`${className} shrink-0`}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
        d="M2 7h6.8c2.9 0 4.6 1.2 4.6 3.5 0 1.7-1.1 2.9-2.9 3.4l3 5.4h1.4v1.2h-2.8l-3.2-6.3H5.8v5.1h1.6v1.2H2v-1.2h1.9V8.2H2V7Zm3.8 1.3v4.6h2.9c1.8 0 2.7-.9 2.7-2.3 0-1.5-.9-2.3-2.7-2.3H5.8Z"
      />
      <path
        d="M21.8 4.9a3.4 3.4 0 1 0 .1 3.7V6.9h-2.8"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
