# 👥 NullSET Beginner-Friendly Team Guide (`USERS.md`)

> **How to read this file:** You do NOT need to be a coding expert to use this guide. Find your role (**Person A, B, C, or D**) below. It tells you in plain words **what to open**, **what to start with**, **what to think about**, and **step-by-step what to do**.

---

## ⚡ Step 0: Everyone Does This Together First
1. **Make Your Team Copy:** Go to `NullSET17/NEWCOMER` on GitHub and click **"Use this template" -> "Create a new repository"** (never put project files inside `NEWCOMER`).
2. **Download to Your Laptop:** Open PowerShell/Terminal and run:
   ```bash
   git clone <YOUR-NEW-REPO-LINK>
   cd <YOUR-REPO-NAME>
   npm install
   ```
3. **Open Your Own Workspace (Branch):** So nobody overwrites each other's files, run your command:
   - **Person A:** `git checkout -b feat/backend`
   - **Person B:** `git checkout -b feat/integration`
   - **Person C:** `git checkout -b feat/frontend`
   - **Person D:** `git checkout -b docs/qa`
4. **How to Talk to AI:** Always start every message to Cursor, Claude Code, Codex, or Antigravity with:
   > `I am Person [A/B/C/D]. Follow AGENTS.md and ...`

---

## 🅰️ PERSON A — Team Leader, Brain (Backend) & Stage Speaker

### 1. What to Open
- **Your AI Tools:** Google Antigravity, Claude Code (in terminal)
- **Websites You Need:**
  - [Supabase](https://supabase.com) — Where user data and history get saved
  - [Google AI Studio](https://google.com) — Where you get your free Gemini AI key
  - [Vercel](https://vercel.com) — Where you put your website online for judges
  - [GitHub](https://github.com) — Where you approve and combine your teammates' work
- **Your Folders in the Project:** `ARCHITECTURE.md`, `src/app/api/`, `supabase/`, `.env.example`

### 2. What to Start With (And When)
- **Right after the team picks the idea (during the hackathon, BEFORE anyone writes code):** Open `ARCHITECTURE.md` and write down in plain detail what information the user enters, what the AI sends back, and what gets saved. Your teammates' AI tools read this file so everyone stays on the same page.
- Copy `.env.example` to `.env.local`, paste your secret AI/database keys inside, and send `.env.local` privately to your team on WhatsApp/Discord (never upload it to GitHub).

### 3. What to Think About
- **Keep it simple:** Build ONE smart feature that works 100% of the time instead of five broken ones.
- **Expect mistakes:** Think *"What if a judge clicks Submit with an empty box or pastes huge text?"*—tell your AI to block bad inputs safely.
- **Explain the "Why":** Be ready to explain clearly to judges what problem your app solves and why it matters.

### 4. Step-by-Step What to Do
1. Fill out `ARCHITECTURE.md` with every detail of what goes in and what comes out of your app (use Prompt **A1** in `NULLSET_PROMPTS.md`).
2. Tell Claude Code / Antigravity to build the backend AI logic inside `src/app/api/` (use Prompt **A2**).
3. Create your database tables on Supabase if your app needs to save data (use Prompt **A6**).
4. On GitHub, click **Pull Requests** and merge your teammates' finished work (`feat/frontend`, `feat/integration`, `docs/qa`) into `main`.
5. Put your secret keys into Vercel Settings, publish the live website link, and deliver the final presentation to the judges.

---

## 🅱️ PERSON B — Connector (Links Buttons to Brain) & Slide Deck Maker

### 1. What to Open
- **Your AI & Slide Tools:** Cursor, OpenAI Codex, Microsoft PowerPoint (or LibreOffice Impress)
- **Helpful Links:** [Next.js Docs](https://nextjs.org), [TypeScript Docs](https://typescriptlang.org)
- **Your Folders in the Project:** `src/types/api.ts`, `src/lib/api-client.ts`, and connecting buttons inside `src/app/page.tsx`

### 2. What to Start With (And When)
- **During brainstorming (before coding starts):** Open PowerPoint on your laptop and make the 6 basic slides (1. Problem, 2. Our Solution, 3. How It Works Diagram, 4. Tools Used, 5. Live Demo, 6. Future Impact).
- **Once Person A finishes writing `ARCHITECTURE.md`:** Open `ARCHITECTURE.md` so you know the exact names of the data going between the screen and the backend.

### 3. What to Think About
- **You connect the two halves:** Think of the app like a TV and a remote control. **Person C** builds the remote control (the screen and buttons). **Person A** builds the TV (the AI brain). **Your job** is telling the AI to connect the buttons to the brain so clicking a button actually triggers the AI.
- **Do not touch the look:** When you ask AI to connect the buttons in `src/app/page.tsx`, always tell it: *"Connect the buttons to the backend, do NOT change any colors, sizes, or design that Person C made."*
- **Have a backup plan:** Make sure if the hall Wi-Fi disconnects during the final stage pitch, the app automatically shows saved demo results so nothing ever freezes.

### 4. Step-by-Step What to Do
1. Once Person A updates `ARCHITECTURE.md`, open Cursor/Codex and run Prompt **B1** and **B2** from `NULLSET_PROMPTS.md` to prepare the connection files.
2. Wait until Person C pushes their screen design (`feat/frontend`), then pull their code onto your laptop.
3. Tell Cursor/Codex (using Prompt **B3**) to connect Person C's submit button and 3 sample buttons to Person A's backend.
4. Add the offline/bad-Wi-Fi safety backup using Prompt **B5**.
5. Take screenshots of the finished working app, paste them into your PowerPoint slides, and click through the live app on stage while Person A speaks.

---

## 🅲 PERSON C — Screen & Button Designer (Frontend UI/UX)

### 1. What to Open
- **Your Design & Code Tools:** Cursor, [Excalidraw](https://excalidraw.com)
- **Websites to Copy Ready-Made Designs From:** [v0 by Vercel](https://v0.dev), [Magic UI](https://magicui.design), [Aceternity UI](https://aceternity.com), [React Bits](https://reactbits.dev), [shadcn/ui](https://shadcn.com), [Lucide Icons](https://lucide.dev)
- **Your Folders in the Project:** `src/components/`, `src/app/page.tsx`, `src/app/layout.tsx`, `src/lib/mock-data.ts`

### 2. What to Start With (And When)
- **During brainstorming:** Draw rough boxes on paper or [Excalidraw](https://excalidraw.com) showing where the input box goes, where the button goes, and where the AI answer appears.
- **When coding starts:** Open [v0 by Vercel](https://v0.dev) or [Magic UI](https://magicui.design), pick the exact background, card, or button style you like, and copy its code or install command.

### 3. What to Think About
- **Keep it on one screen:** Put the input box on the left and the AI answer on the right so judges see everything immediately without scrolling down.
- **Follow the 60-30-10 color rule:** Keep 60% of the screen a clean plain background, 30% clean cards, and only 10% one bright color for the main button.
- **Make it work on phones too:** Check that buttons aren't too tiny to tap on a phone screen and nothing gets cut off sideways.

### 4. Step-by-Step What to Do
1. Paste the code or link you copied from **v0** or **Magic UI** into Cursor using Prompt **C1** from `NULLSET_PROMPTS.md` so the AI matches the whole website to that exact style.
2. Ask Cursor (Prompt **C2**) to build the main screen using fake placeholder text from `src/lib/mock-data.ts` (you don't need to wait for Person A's backend).
3. Make sure your screen shows 4 things clearly (Prompt **C3**): (1) 3 clickable example buttons before typing, (2) a loading shimmer while waiting, (3) the final AI answer with a "Copy" button, and (4) a clean popup message if an error happens.
4. Push your `feat/frontend` branch to GitHub so Person B can connect your buttons to Person A's backend.

---

## 🅳 PERSON D — App Tester, Video Maker & GitHub Page Finisher

### 1. What to Open
- **Your Testing & Video Tools:** Google Antigravity (Browser Tester), [OBS Studio](https://obsproject.com), [CapCut](https://capcut.com), [Mermaid Live Editor](https://mermaid.live)
- **Your Folders in the Project:** `README.md`, `tests/`, `public/`

### 2. What to Start With (And When)
- **During brainstorming:** Write down 3 realistic, real-world examples of what a user would type into your app, plus a short 60-second script for your launch video.
- **When coding starts:** Open `src/lib/mock-data.ts` and replace the dummy placeholder text with those 3 realistic examples (Prompt **D1**).

### 3. What to Think About
- **Try to break the app:** Pretend you are a strict judge—click buttons twice fast, leave boxes empty, shrink the browser window to phone size, and tell your team immediately if anything breaks.
- **Make the GitHub homepage look great:** Judges open your GitHub link to see how organized your team is. A clear `README.md` with screenshots makes a huge impression.

### 4. Step-by-Step What to Do
1. Open the running app in **Antigravity Browser Agent** (Prompt **D2**) to test every button and check for errors on both laptop and phone screen sizes.
2. Run `npm run build` in the terminal (Prompt **D3**) to make sure there are zero hidden errors before putting the website online.
3. Record a clean 60–90 second walkthrough of the working app using **OBS Studio** and edit it cleanly in **CapCut**.
4. Replace `README.md` with a clean summary of your finished project, screenshots, and live website link (Prompt **D5**), and double-check that the live Vercel website link works properly (Prompt **D4**).
