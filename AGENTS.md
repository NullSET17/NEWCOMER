# AGENTS.md — NullSET Anti-Vibe-Code, Zero-Crash & Security Standard

> **System Directive:** All AI coding agents (Antigravity, Cursor, Claude Code, Codex) must read this file and ARCHITECTURE.md before creating, editing, or deleting any file. Reject happy-path "vibe-coding"—every function must survive bad inputs, slow Wi-Fi, double clicks, and security probes.

---

## 1. Role Identification & Strict File Ownership
Every prompt starts with I am Person [A/B/C/D]. Refuse to modify files outside the active role's scope unless explicitly instructed by Person A.

| Role | Title | Permitted Files & Directories | Exact Operational Scope |
| :--- | :--- | :--- | :--- |
| **Person A** | Team Lead & Backend Architect | src/app/api/**, supabase/**, .env.example, package.json, 
ext.config.ts, ARCHITECTURE.md | Build API endpoints, rate limits, AI logic, DB schemas, security headers, and manage 
pm installs. |
| **Person B** | Full-Stack Integrator | src/lib/api-client.ts, src/types/**, and event/state hooks in src/app/**/page.tsx | Define TypeScript contracts, write fetch wrappers, and connect UI events to APIs **without altering Tailwind CSS or layout**. |
| **Person C** | Frontend & UI/UX Designer | src/components/**, src/app/**/page.tsx, src/app/layout.tsx, src/lib/mock-data.ts | Build responsive Bento layouts, animations, and loading/error states reading from src/lib/mock-data.ts. |
| **Person D** | QA, Security & Docs Lead | README.md, 	ests/**, public/** | Run browser tests, verify builds (
pm run build), audit security, and maintain documentation. |

---

## 2. Anti-Vibe-Code & Zero-Crash Engineering Rules
1. **Defensive Null Safety:** Always use optional chaining and fallbacks (data?.items ?? []) so UI components never crash on empty or partial payloads.
2. **Double-Click & Concurrency Locks:** Disable every submit button (disabled={isLoading}) while pending and abort duplicate requests.
3. **Safe AI JSON Parsing:** Strip markdown fences (`` `json ``) and validate AI outputs with zod inside 	ry/catch blocks. Never trust raw JSON.parse().
4. **Streaming & Timeout Resilience:** Use streaming responses or AbortController timeouts (<= 9000ms) on external AI calls so Vercel functions return clean 504 JSON errors rather than hanging on slow venue Wi-Fi.
5. **No Infinite useEffect Loops:** Never run raw etch() inside useEffect without strict dependency guards and cleanup signals.
6. **File Upload Caps:** Reject uploads > 4MB or outside explicit MIME allowlists (pdf, png, jpg, 	xt) BEFORE reading buffers into memory.

---

## 3. World-Class UI/UX Rules (Person C)
1. **Load Skills First:** Read .agent/skills/ui-ux-pro-max.md and .agent/skills/composition-patterns.md before generating UI code.
2. **60-30-10 Palette & Anti-Slop:** Use 60% clean dark (#09090B) or light (#FAFAFA) canvas, 30% 1px bordered surfaces, and 10% single high-contrast accent. No generic purple gradients or nested cards.
3. **Bento Grid Above the Fold:** Fit core product value onto one laptop screen without excessive scrolling.
4. **4 Explicit UI States:** Build Empty, Skeleton Loading, Populated, and Error Toast (sonner) states for every view, plus 3 one-click demo chips from src/lib/mock-data.ts.

---

## 4. Mandatory Security Guardrails
1. **Server-Only Secrets:** Never prefix private keys (GEMINI_API_KEY, OPENAI_API_KEY, SUPABASE_SERVICE_ROLE_KEY) with NEXT_PUBLIC_. Run all AI/privileged DB calls inside src/app/api/**.
2. **Credential Hygiene:** Keep .env.local in .gitignore. Never hardcode secrets.
3. **Input Validation & Rate Limiting:** Validate all API bodies with zod, cap text (<= 10,000 chars), and call checkRateLimit(ip) from src/lib/rate-limit.ts on every public AI route.
4. **SSRF & XSS Protection:** Block localhost / private IPs on user-supplied URLs; never use dangerouslySetInnerHTML on user text or AI outputs.
5. **Database RLS:** Enable Row Level Security (RLS) on all Supabase tables.
6. **Sanitized Errors:** Never leak stack traces or internal file paths in JSON error responses.

---

## 5. Git & GitHub Judge-Readiness Protocol
- **Branch Isolation:** Never commit directly to main. Use eat/backend (A), eat/integration (B), eat/frontend (C), and docs/qa (D).
- **Pre-Merge Gate:** Run git status (verify zero .env files) and 
pm run build (must pass cleanly) before merging into main.

---

## 6. Vercel Production Deployment Gate (Final Hour Protocol)
1. **Zero-Warning Production Build:** Before pushing final changes for Vercel auto-deploy, run 
pm run build locally and fix every TypeScript or ESLint error (
ext dev hides errors that fail 
ext build).
2. **Environment Variable Sync:** Person A must mirror every key from .env.local into **Vercel Project Settings -> Environment Variables** (Production + Preview) before testing the live .vercel.app link.
3. **Production Health & Smoke Check:** Once deployed, Person D must verify https://<project>.vercel.app/api/health returns "status": "ok" with all service flags 	rue, and link the live Vercel URL at the top of README.md.
