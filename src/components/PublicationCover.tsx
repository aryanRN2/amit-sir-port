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
  { match: ['small-scale forestry'], src: '/covers/journal-11842.jpg' },
  { match: ['forest ecosystems'], src: '/covers/journal-40663.jpg' },
  { match: ['physics and chemistry of the earth'], src: '/covers/journal-14747065.jpg' },
  { match: ['advances in space research'], src: '/covers/journal-02731177.jpg' },
  { match: ['remote sensing applications'], src: '/covers/journal-23529385.jpg' },
  { match: ['cities'], src: '/covers/journal-02642751.jpg' },
  { match: ['science of the total environment'], src: '/covers/journal-00489697.jpg' },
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

const WILEY_COVER_BY_ISBN: Record<string, string> = {
  '9781119910527': '/covers/isbn-9781119910527.jpg',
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

  const wileyMatch = doi.match(/10\.1002\/(978[0-9]+)/i);
  if (wileyMatch && WILEY_COVER_BY_ISBN[wileyMatch[1]]) {
    return WILEY_COVER_BY_ISBN[wileyMatch[1]];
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

interface PlaceholderStyle {
  mark: string;
  bar: string;
}

function getPlaceholderStyle(venue?: string, type?: PublicationItem['type']): PlaceholderStyle {
  const v = (venue ?? '').toLowerCase();

  if (v.includes('proceedings of the national academy')) return { mark: 'PNAS', bar: '#1F3A52' };
  if (v.includes('plos biology')) return { mark: 'PLOS', bar: '#24574F' };
  if (v.includes('nature ecology')) return { mark: 'NEE', bar: '#2E3B38' };
  if (v.includes('science advances')) return { mark: 'SciA', bar: '#2B3A42' };
  if (v.includes('frontiers')) return { mark: 'FR', bar: '#24574F' };
  if (v.includes('geocarto')) return { mark: 'GEO', bar: '#3B544F' };
  if (v.includes('tropical ecology')) return { mark: 'TECO', bar: '#2E5947' };
  if (v.includes('isprs')) return { mark: 'ISPRS', bar: '#334857' };
  if (v.includes('ssrn')) return { mark: 'SSRN', bar: '#4C565E' };
  if (v.includes('arxiv')) return { mark: 'arXiv', bar: '#5E3A36' };
  if (v.includes('springer')) return { mark: 'SN', bar: '#2A4259' };
  if (v.includes('elsevier')) return { mark: 'ELS', bar: '#4A5552' };
  if (v.includes('wiley')) return { mark: 'WILEY', bar: '#283B4A' };
  if (v.includes('crc press')) return { mark: 'CRC', bar: '#4A4742' };
  if (v.includes('cambridge structural')) return { mark: 'CCDC', bar: '#4D5258' };

  if (type === 'book' || v.includes('book')) return { mark: 'BOOK', bar: '#2E3533' };
  if (type === 'book-chapter') return { mark: 'CHAP', bar: '#3F524E' };
  if (type === 'review') return { mark: 'REV', bar: '#24574F' };
  if (type === 'conference-paper') return { mark: 'CONF', bar: '#4A5250' };
  if (type === 'preprint') return { mark: 'PRE', bar: '#5A554E' };
  if (type === 'dataset') return { mark: 'DATA', bar: '#4D5459' };
  return { mark: 'PAPER', bar: '#3F4B48' };
}

interface PublicationCoverProps {
  src?: string | null;
  doi?: string | null;
  venue?: string;
  type?: PublicationItem['type'];
  year?: number;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function PublicationCover({
  src,
  doi,
  venue,
  type,
  year,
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

  const { mark, bar } = getPlaceholderStyle(venue, type);

  return (
    <span
      aria-hidden="true"
      className={`${sizeClass} inline-flex shrink-0 flex-col justify-between overflow-hidden border border-[var(--rule)] bg-white`}
    >
      <span className="h-[5px] w-full shrink-0" style={{ backgroundColor: bar }} />
      <span className="flex flex-1 flex-col justify-between px-1.5 pb-1.5 pt-1">
        <span className="font-mono text-[9px] font-medium leading-none tracking-[0.03em] text-[var(--ink)]">
          {mark}
        </span>
        <span className="flex flex-col gap-[3px]">
          <span className="h-[1.5px] w-full bg-[var(--rule)]" />
          <span className="h-[1.5px] w-4/5 bg-[var(--rule)]" />
          <span className="h-[1.5px] w-3/5 bg-[var(--rule)]" />
        </span>
        <span className="font-mono text-[8px] leading-none tabular-nums text-[var(--muted)]">
          {year && year > 0 ? year : ''}
        </span>
      </span>
    </span>
  );
}
