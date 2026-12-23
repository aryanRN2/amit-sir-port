import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react';
import type { PageRoute } from '../App';
import { PROFILE } from '../data/profile';
import {
  MAX_QUESTION_LENGTH,
  ROUTE_LABELS,
  STARTER_PROMPTS,
  renderSafeMarkdown,
  type ChatMessage,
} from './chatShared';
import { SiriWave } from './ui/siri-wave';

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
  const shouldAutoScrollRef = useRef(true);
  const msgCounterRef = useRef(0);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);

  // Prevent browser auto-scrolling the viewport during the View Transition when focusing composer
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const timer = window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  // Auto-grow composer height smoothly up to 120px without layout jitter
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [draft]);

  // Smoothly track bottom only when user is already near the bottom
  useEffect(() => {
    if (messages.length === 0 && !loading) return;
    const scroller = scrollContainerRef.current;
    if (!scroller || !shouldAutoScrollRef.current) return;
    window.requestAnimationFrame(() => {
      scroller.scrollTo({
        top: scroller.scrollHeight,
        behavior: 'smooth',
      });
    });
  }, [messages, loading]);

  const handleThreadScroll = () => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;
    const distanceFromBottom = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight;
    shouldAutoScrollRef.current = distanceFromBottom < 120;
  };

  const handleReset = () => {
    setMessages([]);
    setDraft('');
    shouldAutoScrollRef.current = true;
    inputRef.current?.focus({ preventScroll: true });
  };

  const sendQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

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
      {/* Subtle dimmed Siri Wave backdrop once conversation starts */}
      {hasMessages && (
        <div className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden">
          <SiriWave
            theme="light"
            active={loading}
            dimmed
            className="h-[260px] w-full max-w-[920px] sm:h-[300px]"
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
                  I am Amit Kumar’s AI assistant
                </h1>
                <p className="mt-2.5 text-[15px] leading-[1.55] text-[#555555]">
                  Ask me about his research, projects, publications, awards, or contact.
                </p>
              </div>

              {/* Unobstructed WebGL Siri Wave in normal flex flow */}
              <div className="flex w-full items-center justify-center overflow-hidden">
                <SiriWave
                  theme="light"
                  active={loading}
                  className="h-[180px] w-full max-w-[780px] sm:h-[250px]"
                />
              </div>

              {/* Quiet starter chips cleanly below the wave */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {STARTER_PROMPTS.slice(0, 4).map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendQuestion(prompt)}
                    className="min-h-[36px] cursor-pointer rounded-full border border-black/[0.10] bg-white/85 px-3.5 text-[13px] text-[#333333] backdrop-blur-md transition-colors hover:border-black/30 hover:text-[#111111]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto w-full max-w-[680px] space-y-6 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const routeLabel = msg.suggestedRoute ? ROUTE_LABELS[msg.suggestedRoute] : undefined;
                return (
                  <article
                    key={msg.id}
                    className={
                      isUser
                        ? 'ml-auto w-fit max-w-[85%] rounded-2xl border border-black/[0.08] bg-[#F5F5F4] px-4 py-2.5 text-[#111111]'
                        : 'border-t border-black/[0.08] pt-5 first:border-t-0 first:pt-0'
                    }
                  >
                    {!isUser && (
                      <div className="mb-2 flex items-center gap-2">
                        {!msg.isError && (
                          <img
                            src={PROFILE.photoUrl}
                            alt=""
                            aria-hidden="true"
                            className="h-5 w-5 shrink-0 rounded-full object-cover object-top"
                          />
                        )}
                        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#666666]">
                          {msg.isError ? 'Notice' : 'Amit Kumar’s AI'}
                        </p>
                      </div>
                    )}
                    {isUser ? (
                      <p className="text-[15px] leading-[1.6] text-[#111111] sm:text-[16px]">
                        {msg.content}
                      </p>
                    ) : (
                      <div className="space-y-3">
                        <div className={msg.isError ? 'text-[#555555]' : ''}>
                          {renderSafeMarkdown(msg.content, 'light')}
                        </div>
                        {msg.suggestedRoute && routeLabel && !msg.isError && (
                          <a
                            href={`#${msg.suggestedRoute.slice(1)}`}
                            onClick={onNavigate(msg.suggestedRoute, { scrollToContent: true })}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-black/[0.12] bg-white px-3.5 font-mono text-[12px] text-[#111111] transition-colors hover:border-black/35"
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
                  <div className="mb-1.5 flex items-center gap-2">
                    <img
                      src={PROFILE.photoUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 rounded-full object-cover object-top"
                    />
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#666666]">
                      Amit Kumar’s AI
                    </p>
                  </div>
                  <p className="text-[15px] text-[#555555]">Thinking…</p>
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
          <p className="mt-2 text-center font-mono text-[11px] text-[#737373]">
            Answers strictly from Prof. Amit Kumar’s verified portfolio data.
          </p>
        </form>
      </footer>
    </div>
  );
}
