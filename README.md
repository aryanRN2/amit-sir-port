# Prof. Amit Kumar — Academic Portfolio & AI Assistant

An editorial academic portfolio and domain-locked AI assistant for **Prof. Amit Kumar**, Professor of Geography, Institute of Science, Banaras Hindu University (BHU), Varanasi, India.

Live repository: [`aryanRN2/amit-sir-port`](https://github.com/aryanRN2/amit-sir-port)

---

## Key Features

- **Interactive WebGL Particle Stage (`/`):** A custom raw-WebGL point-cloud bust (`ParticleAgent`) that tracks the cursor when idle, previews section states on hover, and smoothly morphs its particles into 3D section logos (**Research**, **Projects**, **Publications**, **Teaching**, **Awards**, **Contact**) without leaving the page.
- **Section-Aware Hero Framing:** Clicking any section in the bottom-center navigation bar updates the flanking editorial summary and metrics to match that section while morphing the center 3D figure.
- **Dedicated AI Assistant Page (`/ai`):**
  - Smooth directional **View Transitions API** (`document.startViewTransition` + `flushSync`) between the portfolio and `/ai`.
  - Pure-white minimal chat interface (`AiPage.tsx`) backed by a custom raw-WebGL GLSL **Siri Wave** shader (`SiriWave`) using optical-glass lobe blending and chromatic aberration.
  - Strictly grounded in Prof. Amit Kumar’s verified portfolio data (`src/data/*.ts`) via the **NVIDIA NIM API** (`nvidia/nemotron-3.5-lightning-30b-a3b`).
  - Smart sticky-bottom internal scrolling, safe React Markdown rendering (no `dangerouslySetInnerHTML`), and contextual section-jump pills back into the portfolio.
- **Quick-Ask Editorial Drawer:** A native modal `<dialog>` slide-over drawer (`ProfessorChat.tsx`) available across portfolio sections with `closedby="any"` light-dismiss and a Safari pointer fallback.
- **Publications & Covers:** Searchable, year-grouped publication index (`185` works, `Most Cited` list, `Cite` modal/copy) with official Elsevier, Springer, and Wiley book/journal covers (`public/covers/`) plus styled editorial mini-cover fallbacks (`PublicationCover.tsx`).
- **Research, Projects, Teaching & Awards:** Interactive bibliometric charts (`recharts`), agency-filtered funded grants (`ISRO`, `MoEFCC`, `DBT`), collapsible course syllabi (`Core` and `Applied & Lab`), Ph.D. supervision records, and institutional logos (`public/logos/`).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | React `19.3.1`, TypeScript `7.1.2` (`strict: true`, `noUnusedLocals`, `noUnusedParameters`) |
| **Build & Dev** | Vite `8.4.5` (`@vitejs/plugin-react`), custom Vite dev middleware for `/api/chat` |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`), CSS custom properties, Geist & Geist Mono |
| **Graphics / Shaders** | Raw WebGL 1.0 + custom GLSL ES shaders (zero external 3D libraries) |
| **Charts & Icons** | `recharts` `3.11.3`, `lucide-react` `1.95.0` |
| **AI Inference** | NVIDIA NIM OpenAI-compatible API (`/v1/chat/completions`), native `fetch()` |
| **Hosting** | Vercel (static SPA + `/api/chat` serverless function) |

---

## AI Assistant Architecture & Guardrails

1. **Single-Source Knowledge Base (`src/lib/professorKnowledge.ts`):**
   - Imports directly from `src/data/*.ts` (`profile`, `career`, `home`, `research`, `booksAndEditorial`, `teaching`, `publications`) so content updates automatically propagate to the AI.
   - Excludes 5 flagged non-Geography 2026 homonym OpenAlex entries from chatbot context while leaving `src/data/publications.ts` intact.
   - Keeps **Google Scholar** (`4,760+` citations, `h-index 37`, `i10 88`) and **OpenAlex** (`5,055` citations, `h-index 40`, `i10 97`) clearly labeled and separated.
   - Uses word-boundary token scoring for short acronyms (`AI`, `ML`, `SAR`, `GIS`, `DBT`) to select the most relevant publications alongside the full core dossier.
2. **Server-Side Endpoint (`api/_chatHandler.ts`, `api/chat.ts`):**
   - `NVIDIA_API_KEY` stays strictly server-side (never prefixed with `VITE_`).
   - Enforces `POST`-only requests, `Origin` allowlisting (`localhost`, `*.vercel.app`, optional `ALLOWED_ORIGINS`), per-IP sliding-window rate limiting (`15 req/min`), 10-turn / 500-char caps, and a `25s` timeout.
   - **Pre-LLM Gate & Anti-Looping:** Blocks obvious off-topic/prompt-injection queries deterministically before calling the API, prunes prior refusal turns so follow-up domain questions answer cleanly, and disables hidden reasoning tokens (`chat_template_kwargs: { enable_thinking: false }`) for fast responses.

---

## Project Structure

```text
├── api/
│   ├── _chatHandler.ts          # Shared Web-standard handler (validation, rate limit, NVIDIA NIM call)
│   └── chat.ts                  # Vercel Serverless Function entry (POST /api/chat)
├── public/
│   ├── covers/                  # Verified Elsevier, Springer, Wiley book & journal covers
│   ├── logos/                   # University, ISRO, MoEFCC, DBT, AGU, IUCN, publisher logos
│   └── portrait.jpeg            # Official BHU faculty portrait
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── particle-agent.tsx   # Raw WebGL particle bust & 3D logo morph engine
│   │   │   ├── particle-shapes.ts   # Procedural 3D point-cloud logo generators
│   │   │   └── siri-wave.tsx        # Raw WebGL GLSL Siri Wave (light & dark themes)
│   │   ├── AiPage.tsx               # Dedicated /ai full-viewport chat page
│   │   ├── ProfessorChat.tsx        # Native <dialog> quick-ask drawer
│   │   ├── chatShared.tsx           # Safe Markdown renderer, starter prompts, route labels
│   │   ├── ParticleStage.tsx        # Full-screen hero stage & section-aware framing
│   │   ├── Hero.tsx / HomeSections.tsx
│   │   ├── ResearchSection.tsx / MetricsCharts.tsx
│   │   ├── ProjectsSection.tsx / PublicationsSection.tsx / PublicationCover.tsx
│   │   ├── TeachingSection.tsx / AwardsSection.tsx / ContactSection.tsx / Footer.tsx
│   ├── data/                        # Single-source TypeScript academic datasets
│   ├── lib/professorKnowledge.ts    # Knowledge base serializer & grounding prompt
│   ├── App.tsx                      # Hash/path router + View Transitions orchestration
│   └── index.css                    # Design tokens, focus rules, View Transition keyframes
├── .env.example                     # Environment variable template
├── tsconfig.json / tsconfig.api.json
├── vercel.json                      # SPA rewrite excluding /api/*
└── vite.config.ts                   # Vite + Tailwind v4 + local /api/chat dev middleware
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` (already gitignored via `*.local`):
   ```env
   NVIDIA_API_KEY=nvapi-your-key-here
   NVIDIA_MODEL=nvidia/nemotron-3.5-lightning-30b-a3b
   ```
   Generate a key at [build.nvidia.com/settings/api-keys](https://build.nvidia.com/settings/api-keys).
3. **Start the dev server:**
   ```bash
   npm run dev
   ```
   Vite’s dev middleware mounts `POST /api/chat` locally using `.env.local`, so both the portfolio and `/ai` work out of the box at `http://localhost:5173`.

### Verification Commands

```bash
npm run typecheck   # Runs tsc --noEmit on both src/ and api/
npm run build       # Runs tsc -b && vite build -> dist/
npm run preview     # Preview production static bundle
```

---

## Vercel Deployment

1. Import the repository into Vercel (framework preset: **Vite**).
2. Under **Project Settings → Environment Variables**, add:
   - `NVIDIA_API_KEY` (Secret) — your `nvapi-...` key
   - `NVIDIA_MODEL` — `nvidia/nemotron-3.5-lightning-30b-a3b`
3. Deploy. `vercel.json` rewrites `/((?!api/).*)` to `/index.html` so `/api/chat` executes as a serverless function while all frontend routes resolve cleanly.
