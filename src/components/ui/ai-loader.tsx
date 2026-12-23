import type { Ref } from 'react';

interface AiLoaderProps {
  text?: string;
  size?: number;
  className?: string;
  orbRef?: Ref<HTMLDivElement>;
  orbHidden?: boolean;
  textDelayMs?: number;
}

/**
 * Animated circular AI thinking loader inspired by 21st.dev's `ai-loader`
 * (adapted for the pure-white minimal /ai page with smooth rotating inset glows
 * and staggered per-letter shimmer).
 */
export function AiLoader({
  text = 'Thinking',
  size = 40,
  className = '',
  orbRef,
  orbHidden = false,
  textDelayMs = 0,
}: AiLoaderProps) {
  const letters = text.split('');

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-3.5 select-none ${className}`}
    >
      <div
        ref={orbRef}
        aria-hidden="true"
        className={`ai-loader-orb relative shrink-0 rounded-full bg-white ${
          orbHidden ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ width: size, height: size }}
      />
      {text && (
        <span
          className={`inline-flex items-center font-sans text-[15px] font-normal tracking-[-0.01em] text-[#111111] ${
            textDelayMs > 0 ? 'ai-blur-in' : ''
          }`}
          style={textDelayMs > 0 ? { animationDelay: `${textDelayMs}ms` } : undefined}
        >
          {letters.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className="ai-loader-letter inline-block"
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
          <span className="sr-only">…</span>
        </span>
      )}
    </div>
  );
}
