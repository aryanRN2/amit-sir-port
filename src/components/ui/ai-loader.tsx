import { useEffect, useState, type Ref } from 'react';

interface AiLoaderProps {
  text?: string;
  /** Optional list of status phrases to cycle through smoothly while thinking */
  phrases?: string[];
  intervalMs?: number;
  size?: number;
  className?: string;
  orbRef?: Ref<HTMLDivElement>;
  orbHidden?: boolean;
  textDelayMs?: number;
}

/**
 * Animated circular AI thinking loader inspired by 21st.dev's `ai-loader`
 * (adapted for the pure-white minimal /ai page with smooth rotating inset glows,
 * staggered per-letter shimmer, and optional cycling status phrases).
 */
export function AiLoader({
  text = 'Thinking',
  phrases,
  intervalMs = 1750,
  size = 40,
  className = '',
  orbRef,
  orbHidden = false,
  textDelayMs = 0,
}: AiLoaderProps) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const hasPhrases = Boolean(phrases && phrases.length > 1);

  useEffect(() => {
    if (!hasPhrases || !phrases) return;
    setPhraseIdx(0);
    const id = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % phrases.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [hasPhrases, phrases, intervalMs]);

  const activeText = phrases && phrases.length > 0 ? phrases[phraseIdx % phrases.length] : text;
  const letters = activeText.split('');
  const delay = phraseIdx === 0 ? textDelayMs : 0;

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
      {activeText && (
        <span
          key={activeText}
          className={`inline-flex items-center font-sans text-[15px] font-normal tracking-[-0.01em] text-[#111111] ${
            hasPhrases || delay > 0 ? 'ai-blur-in' : ''
          }`}
          style={delay > 0 ? { animationDelay: `${delay}ms` } : undefined}
        >
          {letters.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className="ai-loader-letter inline-block"
              style={{ animationDelay: `${idx * 0.06}s` }}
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
