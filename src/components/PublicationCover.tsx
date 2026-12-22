import type { PublicationItem } from '../types';

const JOURNAL_COVER_RULES: { match: string[]; src: string }[] = [
  { match: ['discover applied sciences'], src: '/covers/journal-42452.jpg' },
  { match: ['mechanical science and technology'], src: '/covers/journal-12206.jpg' },
  { match: ['scientific reports'], src: '/covers/journal-41598.jpg' },
  { match: ['indian society of remote sensing'], src: '/covers/journal-12524.jpg' },
  { match: ['natural hazards'], src: '/covers/journal-11069.jpg' },
  { match: ['ecological processes'], src: '/covers/journal-13717.jpg' },
  { match: ['environmental monitoring and assessment'], src: '/covers/journal-10661.jpg' },
  { match: ['arabian journal of geosciences'], src: '/covers/journal-12517.jpg' },
  { match: ['spatial information research'], src: '/covers/journal-41324.jpg' },
  { match: ['discover cities'], src: '/covers/journal-44327.jpg' },
  { match: ['vegetos'], src: '/covers/journal-42535.jpg' },
];

export const BOOK_COVER_BY_ISBN: Record<string, string> = {
  '978-0-443-31406-3': '/covers/book-forests-2025.jpg',
  '978-0-323-99164-3': '/covers/book-urban-2023.jpg',
};

const SPRINGER_ISBNS = new Set([
  '978-3-030-95542-7',
  '978-981-99-2206-2',
  '978-981-13-7665-8',
  '978-3-030-32463-6',
  '978-981-13-8249-9',
  '978-981-99-3660-1',
  '978-3-319-31014-5',
  '978-981-15-4712-6',
  '978-981-19-5478-8',
  '978-3-030-72579-2',
  '978-981-99-0131-9',
  '978-3-031-60761-5',
  '978-981-19-4476-5',
  '978-981-97-7554-5',
  '978-981-96-7882-2',
]);

const ELSEVIER_COVER_BY_DIGITS: Record<string, string> = {
  '9780443314063': '/covers/book-forests-2025.jpg',
  '9780323991643': '/covers/book-urban-2023.jpg',
  '9780128186176': '/covers/isbn-9780128186176.jpg',
  '9780443223204': '/covers/isbn-9780443223204.jpg',
};

export function resolveBookCoverFromDoi(doi?: string | null): string | null {
  if (!doi) return null;

  const springerMatch = doi.match(/10\.1007\/(978-[0-9-]+)/i);
  if (springerMatch) {
    const normalized = springerMatch[1].replace(/[_-]\d+$/, (m) => (m.startsWith('_') ? '' : m));
    if (SPRINGER_ISBNS.has(normalized)) {
      return `/covers/isbn-${normalized}.jpg`;
    }
  }

  const elsevierMatch = doi.match(/10\.1016\/b(978-[0-9-x]+|978[0-9]+)/i);
  if (elsevierMatch) {
    const digits = elsevierMatch[1].replace(/[^0-9]/g, '').slice(0, 13);
    if (ELSEVIER_COVER_BY_DIGITS[digits]) {
      return ELSEVIER_COVER_BY_DIGITS[digits];
    }
  }

  return null;
}

export function resolveJournalCover(venue: string): string | null {
  const lower = venue.toLowerCase();
  for (const rule of JOURNAL_COVER_RULES) {
    if (rule.match.some((m) => lower.includes(m))) return rule.src;
  }
  return null;
}

function getTypeLabel(type?: PublicationItem['type'], venue?: string): string {
  const v = (venue ?? '').toLowerCase();
  if (type === 'book' || v.includes('book')) return 'BOOK';
  if (type === 'book-chapter') return 'CHAP';
  if (type === 'review') return 'REV';
  if (type === 'conference-paper') return 'CONF';
  if (type === 'preprint') return 'PRE';
  if (type === 'dataset') return 'DATA';
  return 'JOUR';
}

interface PublicationCoverProps {
  src?: string | null;
  doi?: string | null;
  venue?: string;
  type?: PublicationItem['type'];
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function PublicationCover({
  src,
  doi,
  venue,
  type,
  alt = '',
  size = 'sm',
}: PublicationCoverProps) {
  const resolved =
    src ?? resolveBookCoverFromDoi(doi) ?? (venue ? resolveJournalCover(venue) : null);

  const sizeClass =
    size === 'lg'
      ? 'h-[136px] w-[102px] sm:h-[156px] sm:w-[116px]'
      : size === 'md'
        ? 'h-[72px] w-[54px]'
        : 'h-[62px] w-[46px]';

  if (resolved) {
    return (
      <img
        src={resolved}
        alt={alt}
        loading="lazy"
        className={`${sizeClass} shrink-0 border border-[var(--rule)] bg-white object-cover`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${sizeClass} inline-flex shrink-0 flex-col items-center justify-between border border-[var(--rule)] bg-[var(--bg)] p-1.5 text-center font-mono text-[10px] tracking-[0.06em] text-[var(--muted)]`}
    >
      <span className="h-[1px] w-full bg-[var(--rule)]" />
      <span>{getTypeLabel(type, venue)}</span>
      <span className="h-[1px] w-full bg-[var(--rule)]" />
    </span>
  );
}
