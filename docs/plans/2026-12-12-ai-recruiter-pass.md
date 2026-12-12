# AI recruiter pass Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use executing-plans to implement this plan task-by-task.

**Goal:** Make the portfolio read, in the first two screens, as an operations manager who builds and deploys AI, for recruiters hiring AI enablement, AI automation, AI solutions and implementation roles. Keep the look.

**Architecture:** Same three pages, same ink / paper / gold editorial design, same fonts. Copy stays in `src/data/content.ts` and `src/data/about.ts`. One new homepage section (`Ai.tsx`) built only from facts already on the site. Icons are Lucide line icons only (one family, one stroke), no brand logos.

**Tech Stack:** React 19 + Vite, Tailwind 4, framer-motion, lucide-react. No new dependencies.

**Branch:** `facelift-2026-12-08` (existing, unmerged). Nothing goes to `main` in this pass.

**Target roles (from his job tracker):** AI & Technology Enablement Specialist, AI Automation Workflow Specialist, AI Solutions Specialist, Applied AI Solutions Analyst, Manager Implementation, Customer Onboarding Manager, Customer Success Manager.

---

## Inventory (what already exists)

- Hero, pitch ("The short version"), role picker ("What are you hiring for?"), Experience with 4 counting results, three project cards, Brick by Brick block, Contact form: all built 12-09.
- 12-09 rulings already in the code: color portrait, dropdown nav, pitch with no statistics, top three project cards, full footer, versatile positioning, one memorable feature (role picker).
- AI content exists only on `/about#ai` (`aiWork` in about.ts: paragraphs + 3 rules) and `/projects` (`agents`, `stack` in content.ts). The homepage says "AI" twice in passing.
- Icons exist only on skill group titles, buttons and the contact rows.
- Not done from 12-09: WebKit check, contact form re-test, in-between widths, schema / llms.txt / share image for `/about` and `/projects`.

## Hard rules for every task

1. Nothing invented. Every fact must already be in `content.ts`, `about.ts` or Resume v9 wording in `roles`. No new numbers, clients, titles or tools.
2. No em dashes. First person "I". No exclamation marks. Banned: seamless, leverage, unlock, elevate, robust, cutting-edge, passionate, "not just X, but Y".
3. Look stays: tokens in `src/index.css` only; Cormorant Garamond / Lora / DM Sans; hairline rules; no floating cards or badges over photos; no brand logos; no new animation library.
4. Motion: transform and opacity only, under 300ms for interface feedback, hover effects inside `@media (hover: hover) and (pointer: fine)`, final state present without motion (reduced motion is handled by `MotionConfig reducedMotion="user"`).
5. Employer tools shown with fictional sample data only.
6. Comment each section in plain words.

---

## Lane A (brain): homepage and its copy

### Task A1: copy in `src/data/content.ts`

- `hero.title`: `Operations & AI Enablement`
- `hero.lead`: `I run onboarding and customer operations, and I build the AI agents, automations and dashboards the team runs on. One of them cut a 30-40 minute review to 10.`
- `sections`: add `{ id: 'ai', label: 'AI work' }` after About; order About, AI work, Projects, Role fit, Experience, Contact.
- `pitch.paragraphs`: after the "both sides of the work" paragraph add: `That last part is where AI comes in. I build agents and automations for the slow, repeated steps, and I keep a person on the final call.` Last paragraph list becomes `Onboarding, implementation, AI enablement, customer operations, leading a team.`
- `glance` "Good fit for": `AI enablement and automation, implementation, onboarding, customer operations, and team lead or manager roles.` Add an `icon` name per row (Briefcase, Target, ArrowLeftRight, MapPin).
- `fits`: rename "Process, data and AI" to `AI enablement and automation`, move it first, add `icon` per role (Sparkles, Rocket, ClipboardCheck, Headset, Users). New lead: `I find the slow, repeated step, build the agent or automation for it, and keep a person on the final call.` Proof (all existing facts): review agent 30-40 to 10; automated follow-ups 16% to 62%; CRM email/SMS/call workflows at HelloHero with AI tools, outputs reviewed before use; KPI dashboards on Azure; three Google AI certificates, builds with AI coding tools and checks what they produce.
- `ledger`: replace the Hazel 99% tile with `Operational review time · 10 min · from 30-40 min, with the AI agent`. Add an `icon` per tile (Timer, TrendingUp, FileCheck2, Bot). The 99% stays in the role picker and on /about.
- `topProjects`: add `icon` per card (Bot, ChartColumn, PhoneCall).
- New export `aiHome`: title `How I put AI to work`, deck `I use AI to get real operational work done faster, with a person checking the result.`, and a `compare` pair `{ before: { label: 'Review by hand', minutes: 40, text: '30-40 min' }, after: { label: 'With the agent', minutes: 10, text: '10 min' } }`. `agents` gets an `icon` per row (ShieldCheck, MessagesSquare, Gauge, PenLine, PhoneCall, GitCommitHorizontal).

Check: `npx tsc -b` passes.

### Task A2: new section `src/components/site/Ai.tsx`

Dark (`bg-ink`) section, `id="ai"`, between the pitch and the projects. Uses `SectionHead dark`. Two columns on desktop, one on phone:
- Left (5 cols): the three rules from `aiWork.rules` (import from about.ts), each with a line icon (ScanSearch, Link2, UserCheck); under them the before/after pair as two thin horizontal bars (cream/20 track, gold fill) whose width grows once when scrolled into view (`scaleX`, origin left, 0.8s ease-out; widths 100% and 25%), with the real labels as text so it reads without motion.
- Right (7 cols): "Agents I have built" as a ruled list of the six `agents`: icon, name, one line, external link where one exists.
- Foot row: Tools (`stack` as `Chip dark`), Certifications (from `certifications`, Award icon), and an arrow link `How I use AI at work` to `/about#ai`.

Check: renders at 1440 and 390, no overflow, heading order h2 then h3.

### Task A3: wire and reorder in `src/App.tsx`

Order: Hero, About, Ai, ProjectsTeaser, Fit, Experience, Practice, Contact. Update the comment.

### Task A4: icons and small edits in existing components

- `About.tsx`: icon beside each "At a glance" label.
- `Fit.tsx`: icon before each role name (same size, inherits the row colour).
- `Experience.tsx`: small icon above each result tile; register the new icon names.
- `ProjectsTeaser.tsx`: kind icon beside the kind label; new deck `I build the tools my work runs on: two AI products and the reporting system my team opens every day.`
- `Hero.tsx`: icon beside each role line (Briefcase, Blocks); lead max width 40ch.
- `Contact.tsx`: intro `Open to AI enablement, implementation, onboarding and customer operations roles, and to select consulting projects. Replies within one business day.`
- `Nav.tsx`: add "AI work" (`/#ai`) to the About dropdown and mobile menu.

### Task A5: Emil polish pass on the files touched

Grep for `transition-all`, `ease-in`, hover rules outside the hover media query, durations over 300ms on interface feedback, missing `active:` press state on pressable things. Fix what is found; report as a Before / After / Why table.

---

## Lane B (one Sonnet worker): detail pages, search and share

Files this lane owns, and no others: `src/data/about.ts`, `src/pages/AboutPage.tsx`, `src/pages/ProjectsPage.tsx`, `index.html`, `public/llms.txt` (new), `public/sitemap.xml`, `public/robots.txt`, `public/og-image.png`.

### Task B1: `/about` leads with AI
Move the `#ai` section to directly after `#summary` in `AboutPage.tsx`; reorder `aboutContents` to match. In `closing.body` change the role list to `AI enablement, implementation, onboarding, customer operations, or leading the team that does that work`. Add one Lucide icon beside each industry name and each "Working with me" point lead (icon names chosen in about.ts, same pattern as `groupIcons` in `Experience.tsx`). Update `aboutIntro.metaTitle` / `metaDescription` to lead with AI work.

### Task B2: head tags in `index.html`
Title `Aamir Ali | Operations & AI Enablement`; description `Aamir Ali runs onboarding and customer operations and builds the AI agents, automations and dashboards behind them. Cut a 30-40 minute review to 10 and onboarding from 8 days to 1. Plano, TX, open to remote.`; same wording in og / twitter tags; keywords add `AI enablement, AI automation, AI agents`. JSON-LD Person: description updated, add `knowsAbout` (AI enablement, workflow automation, AI agents, client onboarding, implementation, customer operations, KPI reporting) and `hasCredential` for the three Google AI certificates. Check how `/about` and `/projects` set their titles today and make `/projects` match `/about`.

### Task B3: GEO files
`public/llms.txt`: who he is, what he does, the three pages, the six builds and six agents, contact, all from content.ts. `robots.txt`: keep allow-all, add explicit allow lines for GPTBot, ClaudeBot, PerplexityBot, Google-Extended. `sitemap.xml`: lastmod 2026-12-12.

### Task B4: share image
Look at `public/og-image.png`. If it carries the old title, rebuild it at 1200x630 in the site's look (ink ground, gold name in Cormorant Garamond, `Operations & AI Enablement`, the color portrait) from a small HTML file in the scratchpad, screenshotted with headless Chrome. Do not commit the HTML.

Check for the lane: `npx tsc -b` shows no errors in the lane's files; `node ~/.claude/skills/design-taste-frontend/scripts/copy-lint.mjs` on `public/llms.txt` wording is not needed; JSON-LD parses (`node -e` JSON.parse of the script body).

---

## Verification (brain, after both lanes)

1. `npm run build` and `npm run lint` clean.
2. Screenshots of `/`, `/about`, `/projects` at 1440, 1024, 768, 390 and one in-between (1180); read every one.
3. No horizontal overflow at 320; console clean.
4. WebKit: load the three pages in Playwright WebKit once.
5. Contact form: submit intercepted, not sent.
6. Impeccable detector on changed files; fix findings.
7. Every first-person line added is listed for Aamir's sign-off.

## Revision 1 (after the plan review, 2026-12-12)

One read-only reviewer checked every planned line against the data files. Faults found and what changed:

| # | Fault | Ruling |
|---|---|---|
| L1 | "AI enablement" is not proven: the record shows building and automating, not training others. | Every "AI enablement" becomes "AI automation". Hero title: `Operations & AI Automation`. |
| L2 | Before/after bars draw a range as a point and read as a stat gimmick. | Cut. No `compare`. |
| L3 | Swapping out the Hazel 99% tile removes the warmest proof. | `ledger` unchanged, no icons on it. |
| L4 | Tool names sat at the bottom of screen three. | New glance row `Builds with` (Claude Code, ChatGPT, Gemini, n8n, Twilio, Supabase); tools sit at the top of the AI section's right column. |
| L5 | `sections` is imported nowhere. | Not edited. |
| L6 | Nav observer list is hard-coded. | Add `'ai'` to it. |
| L7 | `Agents.tsx` (/projects) also renders `agents`. | Lane A owns it; it gets the same icons. |
| L8 | Icons on every row is too busy. | Icons on: AI section, role picker, glance labels, hero role lines, project kind, agents, industries. Not on result tiles or "Working with me". |
| L9 | "two AI products... opens every day" embellishes. | Project deck stays as it is. |
| L10 | Share image already says "Onboarding & Operations · AI systems". | Task B4 cut. |
| L11 | Lanes share `aiWork`. | Lane B must not change the shape of `aiWork`. Icons come from one shared map, `src/components/site/icons.ts` (Lane A creates it). |
| D1 | Role picker opening tab. | AI automation first (the ask is AI roles), Onboarding second. Glance "Good fit for" keeps onboarding first. |

Flag for Aamir: the résumé PDF headline still says "Customer Operations & Experience Manager"; the site headline will say "Operations & AI Automation".

## Not in this pass

- Merge to `main` / going live (needs his look on his own phone and Safari).
- Resume PDF changes; the PDF headline still says the v9 title.
- Brand logos for tools; new photos; the Brick by Brick back-link.
