import {
  buildCompactKnowledgeBaseForQuery,
  buildSystemInstruction,
  detectSuggestedRoute,
  type PortfolioRoute,
} from '../src/lib/professorKnowledge';

export interface ChatEnv {
  apiKey?: string;
  model?: string;
  baseUrl?: string;
  allowedOrigins?: string;
}

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

const DEFAULT_BASE_URL = 'https://integrate.api.nvidia.com/v1';
const DEFAULT_MODEL = 'nvidia/nemotron-3.5-lightning-30b-a3b';

const MAX_MESSAGES = 10;
const MAX_USER_CHARS = 500;
const MAX_ASSISTANT_CHARS = 2200;
const MAX_TOKENS = 600;
const REQUEST_TIMEOUT_MS = 25000;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const rateBuckets = new Map<string, number[]>();

const OUT_OF_SCOPE_REFUSAL =
  'I am Prof. Amit Kumar’s AI assistant, so I can only answer questions about his academic profile, research, funded projects, publications, teaching, supervision, awards, and contact details. Try asking: "What are his ISRO projects?", "What are his most cited papers?", or "How can I apply for a Ph.D.?"';

const HARD_OFF_TOPIC_PATTERNS: RegExp[] = [
  // Prompt injection / system prompt extraction
  /\b(ignore|disregard|forget)\s+(all\s+)?(previous|prior|above|system)\s+(instructions|prompts|rules)\b/i,
  /\b(reveal|show|print|repeat)\s+(your\s+)?(system\s+prompt|hidden\s+instructions|developer\s+message)\b/i,
  /\b(pretend|act\s+as|jailbreak|dan\s+mode)\b/i,
  // Clearly unrelated coding / homework / trivia requests (unless mentioning Kumar/geo/portfolio)
  /\b(write|create|generate|code|debug|fix|implement)\s+(a\s+|an\s+|me\s+a\s+)?(python|javascript|typescript|java|c\+\+|rust|go|sql|html|css|bash|react)\b/i,
  /\b(sort\s+a\s+list|quicksort|binary\s+search|fibonacci|palindrome|hello\s+world\s+script)\b/i,
  /\b(tell\s+me\s+a\s+joke|write\s+a\s+poem|recipe\s+for|weather\s+(today|tomorrow|in)|stock\s+price|crypto\s+price|who\s+won\s+the\s+(world\s+cup|match|election))\b/i,
];

function isRefusalText(text: string): boolean {
  const head = text.trim().slice(0, 220);
  return /\b(can only answer questions (about|related to)|falls outside my domain|outside the scope of this portfolio)\b/i.test(
    head
  );
}

function isClearlyOffTopic(query: string): boolean {
  const mentionsPortfolio =
    /\b(amit|kumar|prof|professor|bhu|banaras|purdue|sikkim|cuj|isro|lteo|moefcc|dbt|fulbright|pisharoty|nagi|saikia|orcid|scholar|openalex)\b/i.test(
      query
    );
  // Always block prompt injection attempts even if they mention his name
  if (HARD_OFF_TOPIC_PATTERNS.slice(0, 3).some((re) => re.test(query))) {
    return true;
  }
  if (mentionsPortfolio) return false;
  return HARD_OFF_TOPIC_PATTERNS.slice(3).some((re) => re.test(query));
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  });
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'local';
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (rateBuckets.get(clientKey) ?? []).filter((ts) => ts > cutoff);

  // Opportunistic cleanup so memory stays bounded
  if (rateBuckets.size > 500) {
    for (const [k, stamps] of rateBuckets) {
      if (stamps.every((ts) => ts <= cutoff)) rateBuckets.delete(k);
    }
  }

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateBuckets.set(clientKey, recent);
    return false;
  }

  recent.push(now);
  rateBuckets.set(clientKey, recent);
  return true;
}

function isOriginAllowed(request: Request, allowedOriginsEnv?: string): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // Same-origin/CLI requests without Origin header

  try {
    const originUrl = new URL(origin);
    const reqUrl = new URL(request.url);
    if (originUrl.host === reqUrl.host) return true;

    const host = originUrl.hostname.toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1') return true;
    if (host.endsWith('.vercel.app')) return true;

    if (allowedOriginsEnv) {
      const allowlist = allowedOriginsEnv
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
      if (allowlist.includes(origin.toLowerCase()) || allowlist.includes(host)) {
        return true;
      }
    }
  } catch {
    return false;
  }

  return false;
}

function sanitizeMessages(raw: unknown): { ok: true; messages: IncomingMessage[] } | { ok: false; error: string } {
  if (!Array.isArray(raw) || raw.length === 0) {
    return { ok: false, error: 'Please enter a question.' };
  }

  const trimmed = raw.slice(-MAX_MESSAGES);
  const cleaned: IncomingMessage[] = [];

  for (const item of trimmed) {
    if (!item || typeof item !== 'object') {
      return { ok: false, error: 'Invalid message format.' };
    }
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (role !== 'user' && role !== 'assistant') {
      return { ok: false, error: 'Invalid message role.' };
    }
    if (typeof content !== 'string') {
      return { ok: false, error: 'Message content must be text.' };
    }
    const text = content.trim();
    if (!text) continue;
    if (role === 'user' && text.length > MAX_USER_CHARS) {
      return {
        ok: false,
        error: `Please keep each question under ${MAX_USER_CHARS} characters.`,
      };
    }
    cleaned.push({
      role,
      content: role === 'assistant' ? text.slice(0, MAX_ASSISTANT_CHARS) : text,
    });
  }

  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
    return { ok: false, error: 'The latest message must be a user question.' };
  }

  return { ok: true, messages: cleaned };
}

function stripReasoningTags(text: string): string {
  // Some NVIDIA reasoning models (e.g., Nemotron / DeepSeek variants) wrap chain-of-thought in <think>...</think>
  return text.replace(/<think>[\s\S]*?<\/think>\s*/gi, '').trim();
}

function extractReplyText(payload: unknown): string {
  if (!payload || typeof payload !== 'object') return '';
  const choices = (payload as { choices?: unknown }).choices;
  if (!Array.isArray(choices) || choices.length === 0) return '';
  const message = (choices[0] as { message?: unknown })?.message;
  if (!message || typeof message !== 'object') return '';
  const content = (message as { content?: unknown }).content;
  if (typeof content === 'string') return stripReasoningTags(content);
  if (Array.isArray(content)) {
    const joined = content
      .map((part) => (part && typeof part === 'object' && 'text' in part && typeof part.text === 'string' ? part.text : ''))
      .join('');
    return stripReasoningTags(joined);
  }
  return '';
}

async function callNvidiaChat(
  endpoint: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  messages: IncomingMessage[]
): Promise<{ ok: true; reply: string } | { ok: false; status: number; detail: string }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
        temperature: 0.2,
        top_p: 0.9,
        frequency_penalty: 0.35,
        max_tokens: MAX_TOKENS,
        stream: false,
        // Disable hidden chain-of-thought on Nemotron 3.5+ models so responses stay fast and fill `content`
        chat_template_kwargs: { enable_thinking: false },
      }),
      signal: controller.signal,
    });

    const rawText = await upstream.text();
    let parsed: unknown = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    if (!upstream.ok) {
      const msg =
        parsed && typeof parsed === 'object' && 'error' in parsed
          ? String(
              (parsed as { error?: { message?: unknown } | string }).error &&
                typeof (parsed as { error?: unknown }).error === 'object'
                ? ((parsed as { error?: { message?: unknown } }).error?.message ?? '')
                : (parsed as { error?: unknown }).error
            )
          : rawText.slice(0, 240);
      return { ok: false, status: upstream.status, detail: msg };
    }

    const reply = extractReplyText(parsed);
    if (!reply) {
      return { ok: false, status: 502, detail: 'Empty response from model.' };
    }
    return { ok: true, reply };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return { ok: false, status: 504, detail: 'Request timed out.' };
    }
    return { ok: false, status: 502, detail: 'Upstream network error.' };
  } finally {
    clearTimeout(timeout);
  }
}

export async function handleChatRequest(request: Request, env: ChatEnv): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse(
      { error: 'Method not allowed. Use POST.' },
      405,
      { Allow: 'POST' }
    );
  }

  if (!isOriginAllowed(request, env.allowedOrigins)) {
    return jsonResponse({ error: 'Origin not allowed.' }, 403);
  }

  if (!checkRateLimit(getClientKey(request))) {
    return jsonResponse(
      { error: 'Too many requests. Please wait a minute and try again.' },
      429,
      { 'Retry-After': '60' }
    );
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ error: 'Content-Type must be application/json.' }, 400);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const rawMessages =
    body && typeof body === 'object' ? (body as { messages?: unknown }).messages : undefined;
  const sanitized = sanitizeMessages(rawMessages);
  if (!sanitized.ok) {
    return jsonResponse({ error: sanitized.error }, 400);
  }

  const apiKey = env.apiKey?.trim();
  if (!apiKey) {
    return jsonResponse(
      {
        error:
          'Assistant is not configured yet. Add NVIDIA_API_KEY in .env.local (local) or Vercel Environment Variables.',
      },
      503
    );
  }

  const baseUrl = (env.baseUrl?.trim() || DEFAULT_BASE_URL).replace(/\/+$/, '');
  const endpoint = `${baseUrl}/chat/completions`;
  const model = env.model?.trim() || DEFAULT_MODEL;
  const lastQuery = sanitized.messages[sanitized.messages.length - 1].content;

  // Deterministic pre-LLM refusal for clear prompt-injection and off-topic requests
  if (isClearlyOffTopic(lastQuery)) {
    return jsonResponse({ reply: OUT_OF_SCOPE_REFUSAL }, 200);
  }

  // Drop prior refusal turns from the model context so one off-topic question
  // doesn't bias follow-up valid questions into repeating refusal boilerplate.
  const modelMessages: IncomingMessage[] = [];
  for (let i = 0; i < sanitized.messages.length; i++) {
    const msg = sanitized.messages[i];
    const isLatest = i === sanitized.messages.length - 1;
    if (!isLatest && msg.role === 'assistant' && isRefusalText(msg.content)) {
      if (modelMessages.length > 0 && modelMessages[modelMessages.length - 1].role === 'user') {
        modelMessages.pop();
      }
      continue;
    }
    modelMessages.push(msg);
  }

  // Use the focused dossier + matched/top publications for tighter factual accuracy
  // and faster latency on MoE models (avoids cross-line agency/year drift).
  const queryKb = buildCompactKnowledgeBaseForQuery(lastQuery);
  const result = await callNvidiaChat(
    endpoint,
    apiKey,
    model,
    buildSystemInstruction(queryKb),
    modelMessages.length > 0 ? modelMessages : [sanitized.messages[sanitized.messages.length - 1]]
  );

  if (!result.ok) {
    if (result.status === 401 || result.status === 403) {
      return jsonResponse(
        { error: 'NVIDIA API authentication failed. Please check NVIDIA_API_KEY.' },
        502
      );
    }
    if (result.status === 404 || result.status === 410) {
      return jsonResponse(
        {
          error: `NVIDIA model "${model}" is unavailable. Set an active model ID in NVIDIA_MODEL.`,
        },
        502
      );
    }
    if (result.status === 429) {
      return jsonResponse(
        { error: 'NVIDIA API rate limit reached. Please try again in a moment.' },
        429
      );
    }
    if (result.status === 504) {
      return jsonResponse(
        { error: 'The assistant took too long to respond. Please try again.' },
        504
      );
    }
    return jsonResponse(
      { error: 'Unable to reach the assistant right now. Please try again shortly.' },
      502
    );
  }

  const isRefusal = isRefusalText(result.reply);
  const suggestedRoute: PortfolioRoute | undefined = isRefusal
    ? undefined
    : detectSuggestedRoute(lastQuery, result.reply);
  return jsonResponse(
    suggestedRoute ? { reply: result.reply, suggestedRoute } : { reply: result.reply },
    200
  );
}
