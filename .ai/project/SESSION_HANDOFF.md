# Session Handoff — Portfolio Minimal

## 2026-12-13 evening: LIVE on main (commit after 1c1dda02)
- Aamir approved the refined pass ("so much better") and said go live. main fast-forwarded and pushed; Vercel production is READY.
- The real live address is **https://portfolio-minimal-mu.vercel.app**. `portfolio-minimal.vercel.app` belongs to someone else (an unrelated page titled "Portfolio"); every older note that names it is wrong. Page tags, sitemap, robots and llms.txt now point at the -mu address.
- Added per his ask: a second sentence in the hero lead and a leadership paragraph in the home About.
- Open: he wants a better address. `aamirali.vercel.app` looked free on 12-13 (adding it needs his yes; the tool call was blocked without it). Paid options that looked unregistered: aamirali.dev, aamirali.co, aamir-ali.com (he buys, never me). After the pick, replace the -mu address in index.html, public/llms.txt, sitemap.xml, robots.txt.
- Still not checked: Safari / WebKit.

## 2026-12-13 Refined pass (branch `facelift-2026-12-08`, pushed, NOT merged, not live)
- Why: Aamir rejected the 12-12 pass as "tacky and desperate" (a statistic in the hero, a stat strip, a role picker that pitched). Rule now: NO numbers and no selling on the opening page or in any summary; numbers only inside each role's experience. Refined, tactful voice.
- Home is five parts: Hero · About (the only summary, plus three "what I do" lines) · Selected work (four featured projects, list on the left, screenshot swaps on the right) · Experience (résumé timeline, numbers live here) · Contact. Removed: How I put AI to work, the role picker, the four-number strip, the Brick by Brick block.
- `/about` is four parts: Where I started · Experience in depth · How I work with AI · Skills and tools. Removed: In short, Industries, Working with me, Where I fit, the contents list.
- `/projects` is three parts: Featured work (Ask AI Receptionist, Synapse OS, Brick by Brick Ops, Operations review agent; ids are the slugs) · More projects · Agents and automations (no Claude skills listed).
- Nav is four plain links, no dropdowns. Footer has two link columns.
- Motion added: showcase screenshot crossfade and sliding gold marker, magnetic main hero button, outline buttons fill on hover.
- Plan, review record: `docs/plans/2026-12-13-refined-portfolio.md`. Research (24 real sites): `~/dev/Knowledge/documents/portfolio/2026-12-13 Portfolio Research - What Strong Personal Sites Do.docx`.
- Checked in Chrome: build; all three pages at 1440, 1180, 1024, 768, 390, 320 (no sideways scroll, one h1, no console errors); no number outside role experience; 104 in-site links all land; showcase by mouse and keyboard; contact form posts to Web3Forms (intercepted).
- NOT checked: Safari / WebKit; touch on a real tablet; `npm run lint` (no config).
- Waiting on Aamir: (1) look on phone and Safari, then say go live; (2) sign off the new first-person lines (hero lead, the five About paragraphs, "Because I have done this work from the phones up..."); (3) "9 days to 1" in his message vs 8 days on Resume v9 and the site; (4) whether the agent's 30-40 to 10 figure may appear on its project write-up; (5) a personal closing paragraph for About (research: strong sites end on one); (6) résumé PDF headline; Brick by Brick back-link.

## 2026-12-12 AI recruiter pass (branch `facelift-2026-12-08`, commit a38f383d, pushed, NOT merged, not live)
- Why: Aamir is applying to AI roles (AI automation, AI solutions, implementation). The site now says so in the first two screens. Look unchanged (ink / paper / gold).
- Homepage order now: Hero · The short version · **How I put AI to work (new, `Ai.tsx`)** · Three things I built · What are you hiring for? · Experience · Brick by Brick · Contact.
- Headline is `Operations & AI Automation`. "AI enablement" was dropped on purpose: the résumé proves building and automating, not training others. Do not bring it back without new proof.
- Role picker opens on "AI automation", then Onboarding. Glance has a "Builds with" row. Icons: one shared map `src/components/site/icons.ts`, icon names live in the copy files.
- `/about` now leads with "How I use AI". New `public/llms.txt`; robots allows AI crawlers; head tags and JSON-LD updated (knowsAbout, three Google AI certificates).
- Plan + review record: `docs/plans/2026-12-12-ai-recruiter-pass.md` (Revision 1 lists what the reviewer caught).
- Checked: build passes; all three pages at 1440, 1180, 1024, 768, 390, 320 in Chrome with no sideways scroll and no console errors; role picker tabs; nav AI link; contact form posts to Web3Forms (send intercepted, not delivered).
- NOT checked: Safari / WebKit (no matching WebKit installed on this Mac; needs Aamir's own look or `npx playwright install webkit`). `npm run lint` has no config file (was already broken).
- Waiting on Aamir: (1) look on phone and Safari, then say go live; (2) sign off new lines in his voice: hero headline and lead, the pitch sentence "That last part is where AI comes in...", the AI automation lead in the role picker; (3) résumé PDF headline still says "Customer Operations & Experience Manager", decide whether to match; (4) still open from 12-09: top three projects, Brick by Brick back-link.

## 2026-12-09 facelift + restructure (branch `facelift-2026-12-08`, pushed, NOT merged, not live)
- Vercel preview of the branch: https://portfolio-minimal-pdm75qrvl-aamirprincealis-projects.vercel.app (/, /about, /projects all load).
- Three pages now. `/` = Hero (color portrait, mouse glow) · The short version (elevator pitch, no statistics) · What are you hiring for? (role picker, dark) · Experience (results strip that counts up, timeline, core skills) · Three things I built (cards) · Brick by Brick · Contact. `/about` = the long résumé page (roles in depth, AI, industries, all 17 skills, every system, working with me, where I fit). `/projects` = case studies, six builds, agents, earlier projects, Brick by Brick.
- Nav: About and Projects are dropdowns, Experience and Contact are plain links. Footer has contact details and three link columns.
- Copy lives in `src/data/content.ts` and `src/data/about.ts`. Source is Resume v9; nothing invented. Plans: `docs/plans/2026-12-09-*.md`.
- Aamir's rulings this session: keep the ink/paper/gold look (he rejected a from-scratch "navy" rebuild); color photo only; warm copy; homepage = strongest proof plus teasers into detail pages.
- Waiting on Aamir: (1) look at the preview on his phone and in Safari, then say go live (merge to main deploys); (2) sign off the lines written in his voice (pitch, "What I took from it", "Working with me", role picker "Implementation"); (3) confirm the top three projects; (4) confirm "link to Brick by Brick" means a link on the Brick by Brick about page to this portfolio, to add once the new version is live.
- Not done: WebKit test, contact form re-test, schema/llms.txt/og image for /about and /projects, in-between widths beyond 1440/1024/768/390.

## 2026-10-25 facelift (branch facelift-2026-10-25, PR open, not merged)
- Rebuilt the page as one editorial scroll: cover hero (portrait, one-line pitch, "In this issue" contents) · About · Selected work (3 screenshot case studies + 3 text case studies + open-source list) · Agents & automations · The record (Résumé V6 timeline + skills) · Brick by Brick · Contact (Web3Forms form kept).
- Copy in `src/data/content.ts`; old chapter components deleted. Résumé PDF downloadable. New OG image.
- Next: coordinator reviews the Vercel preview, merges to main to deploy. Aamir to confirm: keep House Manager (2020-2023) on timeline (not on Résumé V6); OK to show Covered Care command center screenshot (already public on brickbybrickops.com).

## 🧭 REDESIGN INPUTS — read before the redesign (added 2026-10-17)
- **Competitor/portfolio research:** `.ai/project/COMPETITOR_RESEARCH_2026-10-17.md` — apply Part 4: one plain sentence under the name · one primary button · a number on every project · numbered experience timeline · 3 repeatable case-study cards (problem / what I did / result / tools) · "Hiring me" vs "Working with me" (→ Brick by Brick) routing · one testimonial before contact · visible email + LinkedIn. Text-first; don't force images.
- **Stock photos:** `~/Desktop/Website Photos/Portfolio/` (8 warm editorial desk/people shots, Unsplash free license, credits in `~/Desktop/Website Photos/PHOTO-CREDITS.md`). Use as accents only.
- **Booking link (if needed, Google Calendar):** https://calendar.google.com/calendar/appointments/schedules/AcZssZ2_cAqBz1X8swu4P4EDKS5rFfR-RtTByScJiaGaE6utGysncTxUpZbB_pfW-azdpyjW1sSCg17D

Last session: 2026-04-24

## Status: READY FOR VERCEL DEPLOY — all polish done, nothing left to build

## What Was Built This Session

### Flip Cards — Chapter 02 "The Stack"
- Chapter renamed from "The Craft" to "The Stack" (chapter header + navbar)
- New deck copy: "These aren't tools I've read about — they're part of my daily stack. The list below is just a starting point."
- All 8 tool cards now flip on click — front shows existing tool, back reveals a paired tool:
  - ChatGPT → Codex
  - Claude → Claude Code
  - Gemini → Google Cloud (GCP)
  - n8n → Zapier
  - Blotato → HubSpot CRM
  - Gamma → Zoho CRM
  - Notion → Supabase
  - Canva → Twilio
- Editorial hint above grid, "just some of the tools in rotation" line below
- Footer: "These are just some of the tools in rotation — the stack keeps growing."

### Book Cover Animation (BookCover.tsx)
- Name "AAMIR ALI" now stamps in letter by letter with stagger (0.055s per letter)
- Gold underline draws left → right beneath the name after letters finish
- "Operations & Customer Success Professional" types itself out character by character with blinking cursor
- Tagline "Every chapter, earned." fades in after typewriter completes
- Scroll hint delayed to 3s so all animations finish first

### How It Works — Chapter 05 (ChapterWorkWithMe.tsx)
- All 4 step cards now have Tilt3D 3D hover effect
- Subtle gold glow + border highlight on hover
- Matches the premium feel of the rest of the dark chapters

### Career Timeline — Chapter 04 (ChapterRecord.tsx)
- Vertical line has a slow shimmer that travels down it (gold light passing through)
- Most recent role dot (HelloHero) has a soft pulsing gold ring animation
- All dots are now gold (not gray for older entries)

### CSS additions (index.css)
- `@keyframes timeline-shimmer` — travels down the timeline line
- `@keyframes dot-ring` — soft pulsing ring on current role dot
- `.timeline-shimmer-line` and `.timeline-dot-pulse` CSS classes

### DEV-COMMANDS.md
- Updated portfolio-minimal port to 5175 (most common when Prospect + Clarity are running)
- Added note that it's React + Vite, NOT a static HTML file

## Final Polish (2026-04-24)
- "Click any card" hint: warm off-white at 70% opacity — now clearly readable on dark background
- Timeline shimmer: tighter bright point, faster travel — much more visible on the 1px line
- **Lenis smooth scroll installed (v1.3.23)** — all page scrolling now has weighted momentum/deceleration, feels cinematic and premium. Wired into App.tsx.
- Lenis added per updated frontend-design skill which now lists it as standard for premium sites

## GitHub
- Repo: https://github.com/aamirprinceali/portfolio-minimal
- Branch: main
- Latest commit: "Polish: readable flip hint, stronger timeline shimmer, Lenis smooth scroll"
- Status: PUSHED ✅ — clean, nothing uncommitted

## To view the site
```bash
cd ~/Desktop/dev/portfolio-minimal
npm run dev
# Open http://localhost:5175 (check terminal for exact port)
```

## What's Left — Next Session

### Priority 1: Vercel Deploy
1. Run `npm run build` to confirm clean build
2. Go to vercel.com → New Project → Import from GitHub
3. Pick `aamirprinceali/portfolio-minimal`
4. Click Deploy — no config needed, Vite detected automatically
5. Get the `portfolio-minimal-xxx.vercel.app` URL
6. Share with recruiters and friends for preview

### Priority 2: Link from Portfolio Gateway
- Once deployed, add the real Vercel URL to `portfolio-gateway/js/gateway.js` as the "Professional" option
- Space portfolio links to this as the "Professional" choice

### Priority 3: Mobile polish (optional before deploy)
- Highlight cards 2x2 → 1x1 on mobile
- Contact section 2-col → 1-col on small screens
- Flip cards grid: 2-col on tablet, 1-col on phone

### Ideas Backlog (from this session — do later)
- Animated stats strip below book cover (5+ years · 4 apps shipped · 3 certifications)
- Chapter-aware navbar: already working, could show "Chapter 02 — The Stack" instead of just highlighting
- "Download the Record" button styled as magazine CTA in Chapter 04

## Key Facts for Next Session
- Role title: "Operations & Customer Success Professional"
- Tagline: "Every chapter, earned."
- Web3Forms key: 61182368-6cdc-4631-9ac8-be2a5293d520
- GitHub: https://github.com/aamirprinceali/portfolio-minimal
- This site links FROM portfolio-site (space portfolio) as the "Professional" option
- Design plan: docs/plans/2026-04-16-magazine-book-redesign.md
