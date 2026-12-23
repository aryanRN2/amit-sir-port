interface AiLoaderProps {
  text?: string;
  size?: number;
  className?: string;
}

/**
 * Animated circular AI thinking loader inspired by 21st.dev's `ai-loader`
 * (adapted for the pure-white minimal /ai page with smooth rotating inset glows
 * and staggered per-letter shimmer).
 */
export function AiLoader({ text = 'Thinking', size = 40, className = '' }: AiLoaderProps) {
  const letters = text.split('');

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-3.5 select-none ${className}`}
    >
      <div
        aria-hidden="true"
        className="ai-loader-orb relative shrink-0 rounded-full bg-white"
        style={{ width: size, height: size }}
      />
      <span className="inline-flex items-center font-sans text-[15px] font-normal tracking-[-0.01em] text-[#111111]">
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
    </div>
  );
}
