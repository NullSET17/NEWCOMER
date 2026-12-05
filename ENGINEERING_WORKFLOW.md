# ⚙️ NullSET Technical Engineering Workflow & Process (`ENGINEERING_WORKFLOW.md`)

> **Audience:** Technical leads, developers, and AI agents seeking exact system execution processes, TypeScript contracts, Git merge lifecycles, and architectural specifications. *(For plain-language onboarding, see `USERS.md`.)*

---

## 1. End-to-End Engineering Process & Git Lifecycle
1. **Template Instantiation & Isolation:** Instantiate a new repository from `NullSET17/NEWCOMER` via GitHub's template generator so each pod maintains isolated commit history.
2. **Contract-First Synchronization:** Immediately following ideation, Person A authors `ARCHITECTURE.md` (API routes, JSON schemas, DB DDL). All downstream AI agents read `ARCHITECTURE.md` + `AGENTS.md` to prevent schema drift.
3. **Parallel Branch Execution:** Zero direct commits to `main`. Each seat develops on an isolated branch (`feat/backend`, `feat/integration`, `feat/frontend`, `docs/qa`) with atomic commits every 45–60 minutes.
4. **Integration & Release Pipeline:** `feat/frontend` (C) + `feat/backend` (A) -> wired on `feat/integration` (B) via `src/types/api.ts` and `src/lib/api-client.ts` -> verified by `docs/qa` (D) -> merged by Person A into `main`, triggering Vercel production deployment and `/api/health` verification.

---

## 2. Seat-by-Seat Technical Specifications & Execution Process

### 🅰️ Person A — System Architect, Backend Engineer & Technical Pitch Lead
- **Environment & Tooling:** Google Antigravity (Manager View), Claude Code CLI, [Supabase](https://supabase.com), [Google AI Studio](https://google.com), [Vercel](https://vercel.com), [Next.js Route Handlers](https://nextjs.org)
- **Owned Paths:** `ARCHITECTURE.md`, `src/app/api/**`, `supabase/**`, `.env.example`, `package.json`, `next.config.ts`
- **Technical Specifications:** Enforce `zod` runtime input parsing, payload limits (`<= 10,000` chars, `<= 4MB` file buffers), sliding-window IP rate limiting (`src/lib/rate-limit.ts`), `AbortController` timeouts (`<= 9000ms`) or `ReadableStream` SSE responses, and PostgreSQL Row Level Security (RLS) on all tables.
- **Step-by-Step Technical Process:**
  1. **Contract Definition (Post-Ideation):** Author `ARCHITECTURE.md` defining exact HTTP endpoints, request/response JSON shapes, and database schemas (Prompt **A1**).
  2. **Environment & Database Provisioning:** Copy `.env.example` to `.env.local`, configure Supabase tables with RLS policies, and distribute `.env.local` out-of-band (Prompt **A6**).
  3. **API & Streaming Implementation:** Build validated route handlers inside `src/app/api/` returning standardized `ApiResponse<T>` JSON or SSE streams (Prompts **A2–A5**).
  4. **PR Audit, Merge & Production Release:** Audit diffs for secret leaks, resolve merge conflicts across feature branches, sync `.env.local` variables to Vercel Project Settings, verify `npm run build`, and deliver the technical stage pitch (Prompt **A7**).

---

### 🅱️ Person B — Full-Stack Systems Integrator & Presentation Lead
- **Environment & Tooling:** Cursor IDE, OpenAI Codex CLI, PowerPoint / LibreOffice Impress, [TypeScript Handbook](https://typescriptlang.org), [Next.js Docs](https://nextjs.org)
- **Owned Paths:** `src/types/api.ts`, `src/lib/api-client.ts`, and async state/event bindings inside `src/app/**/page.tsx`
- **Technical Specifications:** Maintain strict TypeScript contract parity between server JSON responses and client consumption; bind `onSubmit`, `onClick`, `isLoading` concurrency locks, and `sonner` toast handlers inside `src/app/page.tsx` without mutating Person C's Tailwind utility classes, layout grid, or Framer Motion primitives; implement automatic fallback interception to `mock-data.ts` on network/quota failures.
- **Step-by-Step Technical Process:**
  1. **Deck Scaffolding (During Ideation):** Construct the 6-slide technical presentation deck (Problem, Solution, System Architecture Diagram, Stack & Security, Live Demo Flow, Impact).
  2. **Contract & Client Generation (Upon `ARCHITECTURE.md` Completion):** Generate TypeScript interfaces in `src/types/api.ts` and build resilient `fetch` / `ReadableStream` wrappers in `src/lib/api-client.ts` (Prompts **B1, B2**).
  3. **Frontend-Backend Wiring:** Pull `feat/frontend`, connect UI triggers and demo chips to `api-client.ts`, and verify double-click disable locks (Prompts **B3, B4**).
  4. **Stage Fallback & Payload Reconciliation:** Wire the Stage Demo Fallback interceptor, resolve any JSON schema mismatches, embed production screenshots into the deck, and operate the live demo client on stage (Prompts **B5, B6**).

---

### 🅲 Person C — Frontend Architect & UI/UX Systems Designer
- **Environment & Tooling:** Cursor IDE, [Excalidraw](https://excalidraw.com), [Figma](https://figma.com), [v0 by Vercel](https://v0.dev), [Magic UI](https://magicui.design), [Aceternity UI](https://aceternity.com), [React Bits](https://reactbits.dev), [shadcn/ui](https://shadcn.com), [Tailwind CSS v4](https://tailwindcss.com), [Lucide Icons](https://lucide.dev)
- **Owned Paths:** `src/components/**`, `src/app/**/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, `src/lib/mock-data.ts`
- **Technical Specifications:** Derive surface polarity (`dark` vs. light), border weights, and `60-30-10` color distribution directly from ingested Magic UI/v0 primitives; register custom Tailwind v4 `@keyframes` inside `@theme` in `globals.css`; enforce a 12-column split workstation on desktop (`lg:grid-cols-12`, `max-w-7xl`, `Ctrl/Cmd+Enter` shortcuts) while guaranteeing `44px` touch targets, `16px` (`text-base`) mobile inputs (preventing iOS auto-zoom), and `min-h-dvh` overflow safety down to `375px`.
- **Step-by-Step Technical Process:**
  1. **Wireframing (During Ideation):** Produce low-fidelity spatial wireframes defining viewport hierarchy and core interaction zones.
  2. **Primitive Ingestion & Theme Sync:** Paste chosen Magic UI/v0 CLI or component code into Cursor, extract modular components (`<200` lines), sync `layout.tsx` polarity + `<Toaster />`, and scaffold the split-pane workspace against `src/lib/mock-data.ts` (Prompts **C1, C2**).
  3. **Interactive State & Polish Pass:** Implement Empty, Skeleton Loading, Populated, and Error Toast states, drag-and-drop file uploaders (`<= 4MB`), one-click report exports, and keyboard shortcuts, then push `feat/frontend` (Prompts **C3–C6**).

---

### 🅳 Person D — QA Automation, Security Verification & Release Engineer
- **Environment & Tooling:** Google Antigravity (Browser Subagent), Claude Code CLI, [OBS Studio](https://obsproject.com), [CapCut](https://capcut.com), [Mermaid Live Editor](https://mermaid.live)
- **Owned Paths:** `README.md`, `tests/**`, `public/**`
- **Technical Specifications:** Validate runtime resilience against rapid concurrency clicks, malformed/empty payloads, XSS injection strings, and `375px` mobile viewport reflow; enforce zero-error TypeScript compilation (`tsc --noEmit`), clean Next.js production builds (`npm run build`), and post-deploy `/api/health` diagnostics.
- **Step-by-Step Technical Process:**
  1. **Fixture Seeding (At Implementation Start):** Replace placeholder entries in `src/lib/mock-data.ts` with 3 realistic, domain-authentic scenarios for UI development and stage fallback (Prompt **D1**).
  2. **Automated Browser Stress Testing:** Execute headless browser checks via Antigravity Browser Agent across all demo chips, edge-case inputs, and mobile breakpoints, logging defects immediately (Prompt **D2**).
  3. **Build Verification Gate:** Run `npm run build` and `npx tsc --noEmit` to eliminate Server/Client boundary warnings or lint errors prior to Vercel deployment (Prompt **D3**).
  4. **Media Production & Release Finalization:** Capture screen walkthroughs in OBS Studio, edit a 60–90s launch video in CapCut, author the final judge-facing `README.md` with Mermaid architecture diagrams, and run post-deploy smoke tests on the live Vercel URL (Prompts **D4, D5**).
