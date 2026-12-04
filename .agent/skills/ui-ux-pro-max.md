# UI/UX Pro Max — Cross-Platform Product Design Specification

> **System Directive:** When Person C pastes a **Magic UI link, CLI command, v0 snippet, or component code**, treat that reference as the visual source of truth and align the entire app to its tokens. If no reference is pasted, default cleanly to shadcn/ui semantic tokens (g-background, 	ext-foreground, order-border) with one high-contrast primary accent.

---

## 1. Reference Ingestion & Tailwind v4 Compatibility
- **CLI & Component Placement:** Install external primitives under src/components/ui/ or src/components/magicui/. Isolate pasted snippets into modular files under src/components/.
- **Surface Polarity Sync:** Match src/app/layout.tsx (className="dark" vs light) and globals.css variables to the pasted component's background polarity so light/dark effects never wash out.
- **Tailwind CSS v4 Keyframes:** This project runs Tailwind v4 (src/app/globals.css). Whenever a pasted Magic UI or Aceternity snippet relies on custom animations, register its @keyframes and --animate-* tokens inside @theme in globals.css.
- **Toast Provider:** Ensure <Toaster /> from sonner is mounted once in src/app/layout.tsx before invoking 	oast().

---

## 2. Color Balance & Contrast Discipline (60-30-10 Rule)
- **60% Dominant Canvas:** Primary viewport background paired with the chosen subtle texture (e.g., dot matrix, grid pattern, or radial depth).
- **30% Secondary Surfaces:** Elevated Bento cards and toolbars defined by crisp 1px–2px borders and clear elevation hierarchy.
- **10% Focal Accent:** One single high-contrast accent color reserved strictly for primary CTAs, active tabs, and critical highlights.
- **Legibility Floor:** Enforce a minimum 14px (	ext-sm) body font size and high-contrast foreground/background pairings across all viewports.

---

## 3. Desktop Workstation Ergonomics (md: / lg: Viewports)
- **Asymmetric Split Workspace:** On desktop (lg:grid-cols-12), anchor interactive controls in a left input pane (lg:col-span-5) and live outputs/telemetry in a right canvas (lg:col-span-7) inside a max-w-7xl container so core workflows fit above the fold.
- **Pro Application Density:** Enforce compact desktop control heights (md:min-h-9 md:text-sm) and tight toolbars to deliver native desktop software ergonomics rather than a stretched phone UI.
- **Keyboard-First Navigation:** Bind Ctrl/Cmd + Enter to primary execution, Esc to dismiss modals or reset state, and display <kbd> shortcut badges (ont-mono text-[11px]) inside desktop action buttons.
- **Precision Pointer States:** Provide crisp border transitions (hover:border-foreground/30), subtle elevation shifts, and explicit cursor affordances on interactive elements.

---

## 4. Mobile-First Ergonomics (< 768px Viewports)
- **Touch Target Compliance:** Enforce a minimum 44px x 44px (min-h-11 min-w-11) hit area with at least 8px (gap-2) separation on touch devices.
- **Viewport Auto-Zoom Prevention:** Apply 	ext-base md:text-sm (16px on mobile) across all <input> and <textarea> elements to prevent forced browser zoom on focus.
- **Dynamic Viewport & Overflow Safety:** Use min-h-dvh rather than h-screen, wrap any echarts inside ResponsiveContainer, and enforce min-w-0 plus reak-words to eliminate horizontal scrolling down to 375px widths.

---

## 5. Product Craft & Mandatory Interactive States
- **Direct-to-Workspace Entry:** Bypass marketing boilerplate; open directly into the core utility with a concise <= 8-word value headline and zero dead # links.
- **Conditional Data Visualization:** Use echarts ONLY when outputs contain genuine numerical metrics or comparisons—never force fake charts onto text-only tools.
- **Live Execution Telemetry:** Render ont-mono metadata badges (latency, confidence score, or record count) inside result headers to demonstrate live processing.
- **Four Mandatory UI States:** Every data view must implement:
  1. **Empty State:** Focused input workspace featuring 3 tap-friendly sample triggers imported from src/lib/mock-data.ts.
  2. **Loading State:** Layout-matched skeleton placeholders paired with step-by-step progress indicators (never bare spinners).
  3. **Populated State:** Scannable Bento output with live telemetry and one-click copy actions backed by sonner toasts.
  4. **Error State:** Non-blocking sonner toast notification with an immediate retry action.
