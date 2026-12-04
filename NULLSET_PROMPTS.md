# NULLSET MASTER AI PROMPT LIBRARY

> Mandatory Rule: Start every prompt with "I am Person [A/B/C/D]. Follow AGENTS.md..." so Antigravity, Cursor, Claude Code, and Codex lock into your assigned folder and obey all rules.

## PERSON A — Backend, AI Engine, Database & Git Merges (Antigravity + Claude Code)

- **A1 (Update Contract):** I am Person A. Follow AGENTS.md. Update ARCHITECTURE.md with our exact API endpoints, request/response JSON payloads, and Supabase table schemas so Person B and C stay synced.
- **A2 (Rate-Limited AI Route):** I am Person A. Follow AGENTS.md and work inside src/app/api/. Build POST src/app/api/process/route.ts that validates input with zod (max 10,000 chars), calls checkRateLimit(ip) from src/lib/rate-limit.ts, calls Gemini/OpenAI with a 9s AbortController timeout, strips markdown fences before zod JSON parsing, and returns sanitized ApiResponse JSON.
- **A3 (Streaming Route):** I am Person A. Follow AGENTS.md and work inside src/app/api/. Build streaming POST src/app/api/stream/route.ts using ReadableStream so tokens arrive immediately without Vercel timeouts. Enforce zod and checkRateLimit(ip).
- **A4 (Safe File Upload):** I am Person A. Follow AGENTS.md and work inside src/app/api/. Build POST src/app/api/upload/route.ts rejecting files >4MB or outside PDF/PNG/JPG/TXT allowlist BEFORE reading bytes into memory.
- **A5 (SSRF-Safe URL Fetch):** I am Person A. Follow AGENTS.md and work inside src/app/api/. Build POST src/app/api/fetch-url/route.ts enforcing https:// only, blocking localhost and private IPs, and fetching with a 6s timeout.
- **A6 (Supabase + RLS):** I am Person A. Follow AGENTS.md and work inside supabase/ and .env.example. Write PostgreSQL tables with Row Level Security (RLS) enabled and list env keys in .env.example.
- **A7 (Security & Merge Audit):** I am Person A. Audit src/app/api/ for NEXT_PUBLIC_ secret leaks, verify zod + rate limits + timeouts, resolve merge conflicts across feat/backend, feat/frontend, and feat/integration, and confirm npm run build passes.

## PERSON B — Full-Stack Integration, Streaming & Stage Fallback (Codex + Cursor)

- **B1 (TypeScript Contracts):** I am Person B. Follow AGENTS.md and ARCHITECTURE.md. Create strict request/response interfaces in src/types/api.ts matching every backend endpoint.
- **B2 (API Client Wrapper):** I am Person B. Follow AGENTS.md and src/types/api.ts. Build a typed fetch wrapper in src/lib/api-client.ts handling network errors, HTTP errors, and AbortSignal cancellation safely.
- **B3 (Wire Live API):** I am Person B. Follow AGENTS.md. Connect src/app/page.tsx submit and 3 demo chips to src/lib/api-client.ts with isLoading locks and sonner error toasts. STRICT RULE: Do NOT alter Person C's Tailwind classes or layout.
- **B4 (Wire Streaming):** I am Person B. Follow AGENTS.md. Connect src/app/page.tsx to src/app/api/stream/route.ts using a ReadableStream reader in src/lib/api-client.ts without changing visual styling.
- **B5 (Stage Demo Fallback):** I am Person B. Follow AGENTS.md. In src/lib/api-client.ts, if a live API call fails due to venue Wi-Fi or quota limits, serve the matching realistic response from src/lib/mock-data.ts after 600ms with a subtle Demo Cache Mode badge.
- **B6 (Fix Payload Mismatch):** I am Person B. Follow AGENTS.md. Compare src/app/api/ JSON output against src/app/page.tsx and src/types/api.ts, fixing field mismatches or optional chaining inside src/lib/api-client.ts.

## PERSON C — Frontend, Magic UI Ingestion & Cross-Device Craft (v0 + Magic UI + Cursor)

- **C1 (Ingest Magic UI / v0):** I am Person C. Follow AGENTS.md and .agent/skills/ui-ux-pro-max.md. Here is the exact Magic UI / v0 component I chose: [PASTE CLI OR CODE]. Save it in src/components/, sync dark/light polarity in layout.tsx and globals.css (registering Tailwind v4 @keyframes in @theme), mount Toaster in layout.tsx, and match its exact tokens and 60-30-10 balance.
- **C2 (PC + Mobile Split Workspace):** I am Person C. Follow AGENTS.md and ui-ux-pro-max.md. Build a direct-to-workspace layout in src/app/page.tsx and modular src/components/ (<200 lines each): desktop (lg:grid-cols-12) puts controls left (col-span-5) and outputs right (col-span-7) in max-w-7xl; mobile (<768px) stacks cleanly with min-h-11 touch targets, text-base md:text-sm inputs, and min-h-dvh.
- **C3 (4 Mandatory UI States):** I am Person C. Follow AGENTS.md and ui-ux-pro-max.md. Render all 4 states using src/lib/mock-data.ts: (1) Empty state with 3 demo chips, (2) Skeleton loading with step pills, (3) Populated state with monospace latency/confidence badges, copy button + sonner toast, and conditional recharts ONLY for real metrics, and (4) Error toast with retry.
- **C4 (File Dropzone):** I am Person C. Follow AGENTS.md and ui-ux-pro-max.md. Build src/components/FileDropzone.tsx supporting drag-and-drop for PDF, PNG, JPG, and TXT (<=4MB) with file size badge and remove button.
- **C5 (One-Click Export):** I am Person C. Follow AGENTS.md and ui-ux-pro-max.md. Add Copy Markdown and Download Report (.md/.json) buttons in the populated output header with sonner toast feedback.
- **C6 (Shortcuts & Polish):** I am Person C. Follow AGENTS.md and ui-ux-pro-max.md. Add Ctrl/Cmd+Enter submit, Esc reset, subtle kbd shortcut badges on desktop buttons, and 60fps transform/opacity framer-motion transitions with zero dead links.

## PERSON D — Autonomous Browser QA, Demo Seeding & GitHub Docs (Antigravity + Claude Code)

- **D1 (Seed Realistic Demo Data):** I am Person D. Follow AGENTS.md. Replace placeholders in src/lib/mock-data.ts with 3 realistic, high-impact domain scenarios tailored to our problem statement for video recording and live demos.
- **D2 (Browser Stress Test):** I am Person D. Follow AGENTS.md. Start dev server, open localhost:3000 in Antigravity Browser Agent, test all 3 demo chips, rapid double-clicks, empty/emoji/script inputs, and 375px mobile width overflow. Report all console or layout errors.
- **D3 (Production Build Gate):** I am Person D. Follow AGENTS.md. Run npm run build and npx tsc --noEmit, and report every TypeScript, lint, or Server/Client boundary error blocking Vercel deployment.
- **D4 (Live Vercel Smoke Test):** I am Person D. Follow AGENTS.md. Open our deployed Vercel URL in Antigravity Browser Agent, check /api/health, run one full user flow, and verify zero 500/504 errors.
- **D5 (Judge-Ready README):** I am Person D. Follow AGENTS.md and ARCHITECTURE.md. Write a sharp README.md with project value hook, problem/solution, Mermaid architecture diagram, security/reliability highlights, local setup steps, and NullSET role breakdown.
