import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react';
import type { PageRoute } from '../App';
import {
  MAX_QUESTION_LENGTH,
  ROUTE_LABELS,
  STARTER_PROMPTS,
  renderSafeMarkdown,
  type ChatMessage,
} from './chatShared';
import { AiLoader } from './ui/ai-loader';

const THINKING_PHRASES = [
  'Thinking',
  'Reading research',
  'Checking papers',
  'Reviewing grants',
  'Preparing answer',
];

interface AiPageProps {
  onNavigate: (
    path: PageRoute,
    opts?: { scrollToContent?: boolean }
  ) => (e: MouseEvent<HTMLAnchorElement>) => void;
}

export function AiPage({ onNavigate }: AiPageProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const latestReplyRef = useRef<HTMLElement>(null);
  const landingOrbRef = useRef<HTMLDivElement>(null);
  const thinkingOrbRef = useRef<HTMLDivElement>(null);
  const flyingOrbRef = useRef<HTMLDivElement>(null);
  const pendingFlipFromRef = useRef<DOMRect | null>(null);
  const shouldAutoScrollRef = useRef(true);
  const msgCounterRef = useRef(0);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [orbFlight, setOrbFlight] = useState<{
    from: { cx: number; cy: number; size: number };
    to: { cx: number; cy: number; size: number };
  } | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  // Auto-grow composer height smoothly up to 120px without layout jitter
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [draft]);

  // Scroll to bottom when sending or thinking; scroll to the TOP of a new assistant
  // reply so long answers start cleanly in view and reveal downward.
  useEffect(() => {
    if (messages.length === 0 && !loading) return;
    const scroller = scrollContainerRef.current;
    if (!scroller || !shouldAutoScrollRef.current) return;

    const lastMsg = messages[messages.length - 1];
    window.requestAnimationFrame(() => {
      if (!loading && lastMsg?.role === 'assistant' && !lastMsg.isError && latestReplyRef.current) {
        const containerTop = scroller.getBoundingClientRect().top;
        const replyTop = latestReplyRef.current.getBoundingClientRect().top;
        const targetTop = Math.max(0, scroller.scrollTop + (replyTop - containerTop) - 68);
        scroller.scrollTo({ top: targetTop, behavior: 'smooth' });
      } else {
        scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' });
      }
    });
  }, [messages, loading]);

  const handleThreadScroll = () => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;
    const distanceFromBottom = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight;
    shouldAutoScrollRef.current = distanceFromBottom < 120;
  };

  // Seamlessly fly & shrink the centered landing orb into the Thinking slot on the first question
  useLayoutEffect(() => {
    const fromRect = pendingFlipFromRef.current;
    if (!fromRect || !loading || messages.length !== 1) return;
    pendingFlipFromRef.current = null;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetEl = thinkingOrbRef.current;
    if (prefersReduced || !targetEl) return;

    const toRect = targetEl.getBoundingClientRect();
    setOrbFlight({
      from: {
        cx: fromRect.left + fromRect.width / 2,
        cy: fromRect.top + fromRect.height / 2,
        size: fromRect.width,
      },
      to: {
        cx: toRect.left + toRect.width / 2,
        cy: toRect.top + toRect.height / 2,
        size: toRect.width,
      },
    });
  }, [loading, messages.length]);

  useEffect(() => {
    if (!orbFlight || !flyingOrbRef.current) return;
    const el = flyingOrbRef.current;
    const dx = orbFlight.to.cx - orbFlight.from.cx;
    const dy = orbFlight.to.cy - orbFlight.from.cy;
    const endScale = orbFlight.to.size / Math.max(1, orbFlight.from.size);

    const anim = el.animate(
      [
        { transform: 'translate3d(0px, 0px, 0) scale(1)', opacity: 1 },
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${endScale})`, opacity: 1 },
      ],
      {
        duration: 640,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards',
      }
    );

    let cancelled = false;
    anim.finished
      .then(() => {
        if (!cancelled) setOrbFlight(null);
      })
      .catch(() => {
        if (!cancelled) setOrbFlight(null);
      });

    return () => {
      cancelled = true;
      anim.cancel();
    };
  }, [orbFlight]);

  // Cancel flight cleanly if a fast deterministic refusal finishes before the flight ends
  useEffect(() => {
    if (!loading && orbFlight) {
      setOrbFlight(null);
    }
  }, [loading, orbFlight]);

  const handleReset = () => {
    pendingFlipFromRef.current = null;
    setOrbFlight(null);
    setMessages([]);
    setDraft('');
    shouldAutoScrollRef.current = true;
    inputRef.current?.focus({ preventScroll: true });
  };

  const sendQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    // Capture the centered orb's exact viewport rect before React switches from landing to chat
    if (messages.length === 0 && landingOrbRef.current) {
      pendingFlipFromRef.current = landingOrbRef.current.getBoundingClientRect();
    }

    shouldAutoScrollRef.current = true;
    const userMsg: ChatMessage = {
      id: `ai-${++msgCounterRef.current}`,
      role: 'user',
      content: question.slice(0, MAX_QUESTION_LENGTH),
    };

    const nextHistory = [...messages.filter((m) => !m.isError), userMsg].slice(-10);
    setMessages((prev) => [...prev, userMsg]);
    setDraft('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map(({ role, content }) => ({ role, content })),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        suggestedRoute?: PageRoute;
        error?: string;
      };

      const replyText = data.reply;
      if (!res.ok || !replyText) {
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${++msgCounterRef.current}`,
            role: 'assistant',
            content:
              data.error ||
              'Sorry, I could not reach the assistant right now. Please try again shortly.',
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${++msgCounterRef.current}`,
          role: 'assistant',
          content: replyText,
          suggestedRoute: data.suggestedRoute,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${++msgCounterRef.current}`,
          role: 'assistant',
          content:
            'Network error while reaching the assistant. Please check your connection and try again.',
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(draft);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendQuestion(draft);
    }
  };

  const hasMessages = messages.length > 0;

  return (
    <div className="ai-page-enter relative flex h-[100dvh] w-full flex-col overflow-hidden bg-white text-[#111111]">
      {/* Fixed FLIP clone smoothly shrinking the 160px hero orb into the 34px Thinking slot */}
      {orbFlight && (
        <div
          ref={flyingOrbRef}
          aria-hidden="true"
          className="pointer-events-none fixed z-30 origin-center"
          style={{
            left: orbFlight.from.cx - orbFlight.from.size / 2,
            top: orbFlight.from.cy - orbFlight.from.size / 2,
            width: orbFlight.from.size,
            height: orbFlight.from.size,
          }}
        >
          <div
            className="ai-loader-orb h-full w-full rounded-full bg-white"
          />
        </div>
      )}

      {/* Soft top edge fade so scrolled messages melt cleanly beneath the floating controls */}
      {hasMessages && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-white via-white/85 to-transparent"
        />
      )}

      {/* Minimal borderless back link (no header bar, stays locked in place) */}
      <a
        href="/"
        onClick={onNavigate('/')}
        className="fixed top-4 left-4 z-20 inline-flex min-h-[40px] items-center gap-1.5 font-mono text-[13px] text-[#555555] transition-colors hover:text-[#111111] sm:top-5 sm:left-6"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
        <span>Portfolio</span>
      </a>

      {hasMessages && (
        <button
          type="button"
          onClick={handleReset}
          aria-label="Start new chat"
          className="fixed top-4 right-4 z-20 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 font-mono text-[12px] text-[#555555] transition-colors hover:text-[#111111] sm:top-5 sm:right-6"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <span>Reset</span>
        </button>
      )}

      {/* Dedicated internal smooth scroll container (zero viewport jump or bounce) */}
      <main
        ref={scrollContainerRef}
        onScroll={handleThreadScroll}
        className="relative z-0 flex-1 overflow-y-auto overscroll-contain scroll-smooth px-4 sm:px-8"
      >
        <div
          aria-live="polite"
          aria-relevant="additions"
          className={`mx-auto flex w-full max-w-[740px] flex-col ${
            hasMessages ? 'min-h-full pt-16 pb-6 sm:pt-20' : 'h-full justify-center pt-10 pb-2'
          }`}
        >
          {!hasMessages ? (
            <div className="flex flex-col items-center justify-center gap-3 text-center sm:gap-5">
              <div className="max-w-[600px]">
                <h1
                  className="font-light tracking-[-0.04em] text-[#111111]"
                  style={{ fontSize: 'clamp(28px, 4.4vw, 48px)', lineHeight: 1.08 }}
                >
                  {'I am Amit Kumar’s AI assistant'.split(' ').map((word, i) => (
                    <span
                      key={`${word}-${i}`}
                      className="ai-blur-word"
                      style={{ animationDelay: `${80 + i * 75}ms` }}
                    >
                      {word}
                      {i < 5 ? ' ' : ''}
                    </span>
                  ))}
                </h1>
                <p
                  className="ai-blur-in mt-2.5 text-[15px] leading-[1.55] text-[#555555]"
                  style={{ animationDelay: '460ms' }}
                >
                  Ask me about his research, projects, publications, awards, or contact.
                </p>
              </div>

              {/* Centered animated AI orb materializing smoothly into existence */}
              <div className="flex w-full items-center justify-center py-6 sm:py-8">
                <div className="ai-orb-materialize">
                  <AiLoader text="" size={160} orbRef={landingOrbRef} />
                </div>
              </div>

              {/* Quiet starter chips cleanly below the wave */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {STARTER_PROMPTS.slice(0, 4).map((prompt, i) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendQuestion(prompt)}
                    className="ai-blur-in min-h-[36px] cursor-pointer rounded-full border border-black/[0.10] bg-white/85 px-3.5 text-[13px] text-[#333333] backdrop-blur-md transition-colors hover:border-black/30 hover:text-[#111111]"
                    style={{ animationDelay: `${560 + i * 65}ms` }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto w-full max-w-[680px] space-y-6 py-4">
              {messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                const isLatestAssistant = !isUser && !msg.isError && idx === messages.length - 1;
                const routeLabel = msg.suggestedRoute ? ROUTE_LABELS[msg.suggestedRoute] : undefined;
                return (
                  <article
                    key={msg.id}
                    ref={isLatestAssistant ? latestReplyRef : undefined}
                    className={
                      isUser
                        ? 'ml-auto w-fit max-w-[85%] rounded-2xl border border-black/[0.08] bg-[#F5F5F4] px-4 py-2.5 text-[#111111]'
                        : 'border-t border-black/[0.08] pt-5 first:border-t-0 first:pt-0'
                    }
                  >
                    {!isUser && msg.isError && (
                      <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#666666]">
                        Notice
                      </p>
                    )}
                    {isUser ? (
                      <p className="text-[15px] leading-[1.6] text-[#111111] sm:text-[16px]">
                        {msg.content}
                      </p>
                    ) : (
                      <div className="space-y-3">
                        <div className={msg.isError ? 'text-[#555555]' : ''}>
                          {renderSafeMarkdown(msg.content, 'light', isLatestAssistant)}
                        </div>
                        {msg.suggestedRoute && routeLabel && !msg.isError && (
                          <a
                            href={`#${msg.suggestedRoute.slice(1)}`}
                            onClick={onNavigate(msg.suggestedRoute, { scrollToContent: true })}
                            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-black/[0.12] bg-white px-3.5 font-mono text-[12px] text-[#111111] transition-colors hover:border-black/35 ${
                              isLatestAssistant ? 'ai-blur-in' : ''
                            }`}
                            style={isLatestAssistant ? { animationDelay: '450ms' } : undefined}
                          >
                            <span>{routeLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}

              {loading && (
                <article className="border-t border-black/[0.08] pt-5">
                  <AiLoader
                    phrases={THINKING_PHRASES}
                    intervalMs={1750}
                    size={34}
                    orbRef={thinkingOrbRef}
                    orbHidden={Boolean(orbFlight)}
                    textDelayMs={messages.length === 1 ? 260 : 0}
                  />
                </article>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Locked bottom composer — never drifts or gets clipped */}
      <footer className="relative z-20 shrink-0 bg-gradient-to-t from-white via-white/95 to-transparent pt-3">
        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-[680px] px-4 pb-[max(0.9rem,env(safe-area-inset-bottom))] sm:px-8"
        >
          <label htmlFor={inputId} className="sr-only">
            Ask a question about Prof. Amit Kumar
          </label>
          <div className="flex items-center gap-2 rounded-full border border-black/[0.12] bg-white/95 py-1.5 pr-1.5 pl-4 backdrop-blur-xl transition-all focus-within:border-black/35 focus-within:ring-1 focus-within:ring-black/15">
            <textarea
              ref={inputRef}
              id={inputId}
              rows={1}
              value={draft}
              maxLength={MAX_QUESTION_LENGTH}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about research, papers, grants…"
              className="ai-composer-input max-h-[120px] min-h-[24px] flex-1 resize-none bg-transparent py-2 text-[15px] leading-[1.45] text-[#111111] placeholder:text-[#737373] sm:text-[16px]"
            />
            <button
              type="submit"
              disabled={loading || !draft.trim()}
              aria-label="Send question"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#111111] text-white transition-all hover:bg-[#2A2A2A] disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/30"
            >
              <ArrowUp className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </form>
      </footer>
    </div>
  );
}
