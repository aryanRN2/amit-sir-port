import type { ReactNode } from 'react';
import type { PageRoute } from '../App';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestedRoute?: PageRoute;
  isError?: boolean;
}

export const STARTER_PROMPTS = [
  "What is Prof. Amit Kumar's research focus?",
  'Which ISRO and MoEFCC projects has he led?',
  'What are his most cited papers and edited books?',
  'Who are his Ph.D. graduates and what did they study?',
  'How can I contact him or apply for a Ph.D.?',
];

export const ROUTE_LABELS: Partial<Record<PageRoute, string>> = {
  '/research': 'View Research',
  '/projects': 'View Funded Projects',
  '/publications': 'View Publications',
  '/teaching': 'View Teaching & Supervision',
  '/awards': 'View Awards & Service',
  '/contact': 'View Contact',
};

export const MAX_QUESTION_LENGTH = 500;

function isSafeUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function renderInline(text: string, keyPrefix: string, isDark: boolean): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  const linkClass = isDark
    ? 'break-words text-white underline decoration-white/35 underline-offset-4 transition-colors hover:decoration-white'
    : 'link-editorial break-words';
  const strongClass = isDark ? 'font-medium text-white' : 'font-medium text-[var(--ink)]';
  const codeClass = isDark ? 'font-mono text-[13px] text-zinc-200' : 'font-mono text-[13px] text-[var(--ink)]';

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const key = `${keyPrefix}-${tokenIdx++}`;
    if (match[1] !== undefined && match[2] !== undefined) {
      const label = match[1];
      const url = match[2];
      if (isSafeUrl(url)) {
        const isExternal = /^https?:/i.test(url);
        nodes.push(
          <a
            key={key}
            href={url}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className={linkClass}
          >
            {label}
          </a>
        );
      } else {
        nodes.push(label);
      }
    } else if (match[3] !== undefined) {
      nodes.push(
        <span key={key} className={strongClass}>
          {match[3]}
        </span>
      );
    } else if (match[4] !== undefined) {
      nodes.push(
        <code key={key} className={codeClass}>
          {match[4]}
        </code>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function renderSafeMarkdown(content: string, tone: 'light' | 'dark' = 'light'): ReactNode {
  const isDark = tone === 'dark';
  const bodyClass = isDark
    ? 'text-[15px] leading-[1.65] text-zinc-200 sm:text-[16px]'
    : 'text-[15px] leading-[1.65] text-[var(--ink)] sm:text-[16px]';
  const listClass = isDark
    ? 'text-[15px] leading-[1.6] text-zinc-200 sm:text-[16px]'
    : 'text-[15px] leading-[1.6] text-[var(--ink)] sm:text-[16px]';
  const headingClass = isDark
    ? 'text-[15px] font-medium leading-[1.5] text-white sm:text-[16px]'
    : 'text-[15px] font-medium leading-[1.5] text-[var(--ink)] sm:text-[16px]';

  const lines = content.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let listItems: { text: string; ordered: boolean }[] = [];
  let paraLines: string[] = [];
  let blockIdx = 0;

  const flushParagraph = () => {
    if (paraLines.length === 0) return;
    const text = paraLines.join(' ').trim();
    if (text) {
      blocks.push(
        <p key={`p-${blockIdx++}`} className={bodyClass}>
          {renderInline(text, `pi-${blockIdx}`, isDark)}
        </p>
      );
    }
    paraLines = [];
  };

  const flushList = () => {
    if (listItems.length === 0) return;
    const ordered = listItems[0].ordered;
    const items = listItems.map((item, i) => (
      <li key={`li-${blockIdx}-${i}`} className={listClass}>
        {renderInline(item.text, `lii-${blockIdx}-${i}`, isDark)}
      </li>
    ));
    blocks.push(
      ordered ? (
        <ol key={`ol-${blockIdx++}`} className="list-decimal space-y-1.5 pl-5">
          {items}
        </ol>
      ) : (
        <ul key={`ul-${blockIdx++}`} className="list-disc space-y-1.5 pl-5">
          {items}
        </ul>
      )
    );
    listItems = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const bulletMatch = /^[-*]\s+(.*)$/.exec(line);
    const orderedMatch = /^\d+\.\s+(.*)$/.exec(line);
    if (bulletMatch || orderedMatch) {
      flushParagraph();
      const ordered = Boolean(orderedMatch);
      if (listItems.length > 0 && listItems[0].ordered !== ordered) {
        flushList();
      }
      listItems.push({ text: (bulletMatch?.[1] ?? orderedMatch?.[1] ?? '').trim(), ordered });
      continue;
    }

    flushList();
    const headingMatch = /^#{1,4}\s+(.*)$/.exec(line);
    if (headingMatch) {
      flushParagraph();
      blocks.push(
        <p key={`h-${blockIdx++}`} className={headingClass}>
          {renderInline(headingMatch[1], `hi-${blockIdx}`, isDark)}
        </p>
      );
      continue;
    }

    paraLines.push(line);
  }

  flushParagraph();
  flushList();

  return <div className="space-y-2.5">{blocks}</div>;
}
