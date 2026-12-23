import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { ArrowRight, ArrowUp, MessageSquare, RotateCcw, X } from 'lucide-react';
import type { PageRoute } from '../App';
import {
  MAX_QUESTION_LENGTH,
  ROUTE_LABELS,
  STARTER_PROMPTS,
  renderSafeMarkdown,
  type ChatMessage,
} from './chatShared';

interface ProfessorChatProps {
  onNavigate: (
    path: PageRoute,
    opts?: { scrollToContent?: boolean }
  ) => (e: MouseEvent<HTMLAnchorElement>) => void;
}

export function ProfessorChat({ onNavigate }: ProfessorChatProps) {
  const titleId = useId();
  const inputId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);

  // Fallback light-dismiss for browsers without <dialog closedby="any"> (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading, isOpen]);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setIsOpen(true);
    window.requestAnimationFrame(() => inputRef.current?.focus());
  };

  const closeDrawer = () => {
    dialogRef.current?.close();
  };

  const handleReset = () => {
    setMessages([]);
    setDraft('');
    inputRef.current?.focus();
  };

  const sendQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    const userMsg: ChatMessage = {
      id: `m-${++msgCounterRef.current}`,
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
            id: `m-${++msgCounterRef.current}`,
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
          id: `m-${++msgCounterRef.current}`,
          role: 'assistant',
          content: replyText,
          suggestedRoute: data.suggestedRoute,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${++msgCounterRef.current}`,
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

  const handleRouteJump = (route: PageRoute) => (e: MouseEvent<HTMLAnchorElement>) => {
    closeDrawer();
    onNavigate(route, { scrollToContent: true })(e);
  };

  return (
    <>
      {/* Quiet editorial trigger button */}
      <button
        type="button"
        onClick={openDrawer}
        aria-label="Ask AI assistant about Prof. Amit Kumar"
        aria-haspopup="dialog"
        className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[var(--rule)] bg-[var(--bg)] px-4 font-mono text-[13px] tracking-[0.03em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:right-6 sm:bottom-6"
      >
        <MessageSquare className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
        <span>Ask</span>
      </button>

      {/* Native modal <dialog> slide-over drawer (no role/aria-modal or body overflow lock needed) */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: 'any' } as Record<string, string>)}
        onClose={() => setIsOpen(false)}
        className="chat-drawer m-0 mt-auto h-[88dvh] max-h-[88dvh] w-full max-w-none flex-col border-t border-[var(--rule)] bg-[var(--bg)] p-0 text-[var(--ink)] open:flex sm:mt-0 sm:ml-auto sm:h-dvh sm:max-h-dvh sm:w-[440px] sm:max-w-[calc(100vw-2rem)] sm:border-t-0 sm:border-l"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--rule)] px-5 py-3.5">
          <div className="min-w-0">
            <h1
              id={titleId}
              className="text-[17px] font-medium leading-[1.25] tracking-[-0.01em] text-[var(--ink)]"
            >
              Ask about Prof. Kumar
            </h1>
            <p className="mt-0.5 font-mono text-[12px] text-[var(--muted)]">
              Portfolio-only assistant
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                aria-label="Start new chat"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-2.5 font-mono text-[12px] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close assistant"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              <X className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Conversation log */}
        <div
          aria-live="polite"
          aria-relevant="additions"
          className="flex-1 overflow-y-auto px-5 py-5"
        >
          {messages.length === 0 ? (
            <div className="space-y-6">
              <p className="text-[15px] leading-[1.6] text-[var(--muted)]">
                Ask about Prof. Amit Kumar’s biography, research, funded projects, publications,
                edited books, Ph.D. supervision, awards, or contact details.
              </p>

              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.05em] text-[var(--muted)]">
                  Suggested questions
                </p>
                <ul className="mt-2 divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
                  {STARTER_PROMPTS.map((prompt) => (
                    <li key={prompt}>
                      <button
                        type="button"
                        onClick={() => void sendQuestion(prompt)}
                        className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 py-2.5 text-left text-[15px] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                      >
                        <span>{prompt}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const routeLabel = msg.suggestedRoute ? ROUTE_LABELS[msg.suggestedRoute] : undefined;
                return (
                  <div
                    key={msg.id}
                    className={
                      isUser
                        ? 'border-l-2 border-[var(--accent)] pl-3.5'
                        : 'border-t border-[var(--rule)] pt-4 first:border-t-0 first:pt-0'
                    }
                  >
                    <p className="mb-1.5 font-mono text-[12px] uppercase tracking-[0.05em] text-[var(--muted)]">
                      {isUser ? 'You' : msg.isError ? 'Notice' : 'Amit Kumar’s AI'}
                    </p>
                    {isUser ? (
                      <p className="text-[15px] leading-[1.55] text-[var(--ink)]">{msg.content}</p>
                    ) : (
                      <div className="space-y-3">
                        <div className={msg.isError ? 'text-[var(--muted)]' : ''}>
                          {renderSafeMarkdown(msg.content)}
                        </div>
                        {msg.suggestedRoute && routeLabel && !msg.isError && (
                          <a
                            href={`#${msg.suggestedRoute.slice(1)}`}
                            onClick={handleRouteJump(msg.suggestedRoute)}
                            className="inline-flex min-h-[36px] items-center gap-1.5 border border-[var(--rule)] px-3 font-mono text-[12px] text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
                          >
                            <span>{routeLabel}</span>
                            <ArrowRight className="h-3 w-3 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {loading && (
                <div className="border-t border-[var(--rule)] pt-4">
                  <p className="mb-1 font-mono text-[12px] uppercase tracking-[0.05em] text-[var(--muted)]">
                    Assistant
                  </p>
                  <p className="text-[15px] text-[var(--muted)]">Searching portfolio…</p>
                </div>
              )}
              <div ref={endRef} />
            </div>
          )}
        </div>

        {/* Composer */}
        <form
          onSubmit={handleSubmit}
          className="shrink-0 border-t border-[var(--rule)] px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <label htmlFor={inputId} className="sr-only">
            Ask a question about Prof. Amit Kumar
          </label>
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              id={inputId}
              autoFocus
              rows={1}
              value={draft}
              maxLength={MAX_QUESTION_LENGTH}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about research, papers, grants…"
              className="min-h-[44px] max-h-[120px] flex-1 resize-none border border-[var(--rule)] bg-[var(--bg)] px-3 py-2.5 text-[15px] leading-[1.4] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !draft.trim()}
              aria-label="Send question"
              className="inline-flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center border border-[var(--accent)] bg-[var(--accent)] text-[#FAFAF8] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowUp className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 font-mono text-[11px] leading-[1.4] text-[var(--muted)]">
            Answers strictly from Prof. Amit Kumar’s verified portfolio data.
          </p>
        </form>
      </dialog>
    </>
  );
}
