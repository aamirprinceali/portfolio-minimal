# Refined portfolio: previews on the home page, one About page, featured live projects

> **For Claude:** REQUIRED SUB-SKILL: Use executing-plans to implement this plan task-by-task.

**Goal:** The site reads as refined and credible, never as a pitch. The home page is a set of short, well-written previews that pull the reader into About, Experience and Projects. Numbers appear only inside each role's experience.

**Architecture:** Same three routes (`/`, `/about`, `/projects`), same look (ink, paper, gold; Cormorant Garamond, Lora, DM Sans). Fewer sections on every page. All copy stays in `src/data/content.ts` and `src/data/about.ts`.

**Tech stack:** React 19, Vite, Tailwind 4, framer-motion, lucide-react, react-router. No new packages.

---

## Aamir's rulings this plan must obey (2026-12-13, verbatim sense)

1. No metrics and no selling on the opening page or in any summary. "Tacky and desperate."
2. Statistics are allowed only where each position's experience is presented, as on the résumé.
3. Eloquent, refined, tactful. He is not asking for a job; the experience and projects speak.
4. Home = quick, impactful previews with "read more" / "see all" routes inward. More words are fine.
5. About = ONE in-depth page with far fewer parts. The summary lives only on the home page.
6. Featured: Ask AI Receptionist, Synapse OS, Brick by Brick, and the operations agent. The rest on Projects.
7. Show agents, tools and automations. Do not list the Claude skills he created.
8. Icons, animation and dynamic buttons where relevant, to show real building skill.
9. Structure and wording follow research into real individual portfolios (see `docs/research/` note below).
10. Standing: nothing invented (Resume v9 is the source), no em dashes, first person, color photo, "AI automation" never "AI enablement".

## Inventory (what exists today)

- Home: Hero, About (pitch + glance), Ai (dark, rules + six agents), ProjectsTeaser (3 cards), Fit (role picker, stat heavy), Experience (stat strip with count-up, timeline, skills), Practice, Contact.
- `/about`: header with 7-item contents, In short, How I use AI, Experience in depth, Industries, Skills, Systems, Working with me, Where I fit.
- `/projects`: header, Work (3 case studies), Projects (6 builds + earlier), Agents, Practice.
- Nav: About and Projects are dropdowns with 6 and 3 items.
- Stats outside experience today: hero lead, role picker, stat strip, topProjects, agents list, AI paragraph, skill stories, `index.html` description.

## Target

### Home (`/`), five parts
1. **Hero.** Name, "Operations & AI Automation", one sentence, current roles, two buttons. No number.
2. **About** (`#about`). Five short paragraphs, three "what I do" lines with icons, an at-a-glance list, button "More about me" to `/about`.
3. **Selected work** (`#projects`). The four featured projects in one interactive showcase: a list on the left, the screenshot on the right changes as you move through the list. Phones get four stacked cards. Button "See all projects".
4. **Experience** (`#experience`). The résumé timeline as it is now (numbers stay here), résumé download, core skills. The four-number strip above it is removed.
5. **Contact.**

Removed from home: `Ai`, `Fit`, `Practice`.

### About (`/about`), four parts
Header with a one-line standfirst, no contents list.
1. **Where I started** (`#story`): the recovery-center opening and the career arc, with Now / Education / Certifications beside it.
2. **Experience in depth** (`#roles`): the four role stories (numbers allowed), closing on the one-line industries note.
3. **How I work with AI** (`#ai`, dark): four paragraphs without numbers, the three rules, the tools.
4. **Skills and tools** (`#skills`): five skill groups without numbers, then the tool groups under one sub-heading.
Closing: résumé, email, book a call. No "Where I fit" paragraph.

Removed: In short, Industries (as its own section), Working with me, Where I fit.

### Projects (`/projects`), three parts
1. **Featured** (`#featured`): the four, each a full write-up: screenshot, what it is, what I built, where it stands, tools, live link.
2. **More projects** (`#more`): Onboarding command center, Managr, Mission Control, Recovery House Finder, Social Supply Co, then the earlier-projects rows.
3. **Agents and automations** (`#agents`): the agents minus "Session wrap-up" (that is a Claude skill), plus two automations from the résumé (document follow-ups at Covered Care; CRM email, SMS and call workflows at HelloHero), no numbers.

Removed: the Practice block (Brick by Brick is now a featured project).

### Nav and footer
Nav: four plain links (About `/about`, Experience `#experience`, Projects `/projects`, Contact `#contact`) and the Résumé pill. No dropdowns. Footer: two link columns (Site, Elsewhere).

### Motion (purpose named, per the animate skill)
- Selected-work showcase: screenshot crossfade and a gold marker that slides between rows (state indication).
- Hero primary button: gentle magnetic pull, mouse only (delight, first screen only).
- Outline buttons: a fill that wipes in on hover (feedback).
- Existing: staged hero entrance, scroll-lit About paragraphs, timeline line that fills, card and arrow nudges.
- Removed: the count-up numbers (goes with the stat strip).
- All gated on `prefers-reduced-motion` and `(hover: hover) and (pointer: fine)`; transform and opacity only.

## Copy (Tier 1, written by the brain; every fact from Resume v9 or existing approved copy)

**Hero lead:** I lead customer onboarding and operations, and I design and build the software that work runs on: AI agents, automations and reporting systems.

**Home About**
- Opener: My first job in this field was answering the phone at a recovery center. Today I own customer onboarding at a healthcare fintech company, lead its analysts, and build the software the team works in.
- The years between taught me this work from every seat. I have taken the calls, managed the pipeline, earned a promotion on performance, built a team from the ground up and written the procedures it ran on. I am as comfortable in front of a client as I am behind the scenes.
- I also build. When a process is slow I map it, fix it and write it down, and then I build what keeps it fixed: a reporting system, an automated follow-up, or an AI agent that does the first pass and leaves the decision with a person.
- On my own time I have designed, built and launched products of my own, including an AI phone receptionist for small businesses and the voice engine behind it. They are live, and the work is below.
- In every one of those roles someone was waiting on an answer: a family, a client, a merchant. I have built my career, and most of my software, around making sure they get it.

**What I do (three lines):** Operations: Onboarding, implementation and customer operations, from the first application to a live, looked-after customer. / AI and software: Agents, automations, reporting systems and web apps, designed, built and shipped by me, with a person on the final call. / Leadership: Building, training and reviewing a team, and writing the procedures and measures it runs on.

**At a glance:** Now / Background (B.S. Neuroscience, University of Texas at Dallas) / Builds with / Based. "Good fit for" removed.

**Selected work deck:** Three products I built and run, and one agent from my day job. Each opens a full write-up.

**Contact intro:** Whether it is a role, a project or a question about something I built, I am glad to hear from you. I reply within one business day.

Project write-ups, About-page paragraphs and the number-free skill stories are in the data files as built; each reuses existing sentences with the figures taken out.

## Tasks

1. `content.ts`: new hero lead, pitch, `whatIDo`, glance; new `selected` (four featured with home blurb + three-part write-up); `builds` becomes the five "more" projects; drop `fits`, `ledger`, `aiHome`, `topProjects`, `featured`, `sections`; agents list edited; stats removed outside `roles`.
2. `about.ts`: new intro, `story`; drop `summary`, `aboutContents`, `working`, `closing`, `industries` (keep `industriesNote`); numbers out of `aiWork` and `skillStories`.
3. Home components: edit `Hero`, `About`, `Experience`; new `SelectedWork`; delete `Ai`, `Fit`, `Practice`, `ProjectsTeaser`; `App.tsx` order.
4. `/about` page rebuilt to four parts. `/projects` page: new `Featured`, `Projects` (more), `Agents`; delete `Work`.
5. `Nav` plain links; `Footer` two columns; `Contact` intro.
6. `index.css`: showcase, button fill. `primitives.tsx`: magnetic wrapper.
7. Head tags and `llms.txt`: remove the figures from the page description; fix section names.
8. Verify: `npm run build`; a script that fails if a digit-percent, "30-40", "8 days" or "from 16" appears in any home-page text outside `#experience`, or anywhere on `/projects`, or on `/about` outside `#roles`; all three pages at 1440, 1180, 1024, 768, 390, 320 with no sideways scroll, one h1, no console errors; showcase works by mouse, keyboard and touch; every in-page link lands on a real id; contact form still posts (intercepted).

## Open for Aamir (defaults taken, listed in the report)
- His message says activation went "9 days to 1"; Resume v9 and the site say 8 days. Site keeps 8 until he confirms.
- The operations agent's time saving (30-40 minutes to 10) now appears only in the Covered Care experience, not on the project write-up.

## Revision 1 (after the plan review and the portfolio research, 2026-12-13)

One reviewer (read-only) checked the plan against Aamir's message and Resume v9. Research: 24 real personal sites, write-up in `~/dev/Knowledge/documents/portfolio/`.

| # | Fault found | Ruling |
|---|---|---|
| L1 | Hero said "lead customer onboarding"; résumé says he owns merchant onboarding | "I run merchant onboarding and customer operations, and I build the software that work depends on, from reporting systems to AI agents." |
| L2 | "lead its analysts", "most of my software", "products ... They are live" overstate | Cut or reworded; Brick by Brick is a practice, not a product |
| L3 | Opener too much like a résumé line; the "hardest days of their lives" line was dropped | Opener is that line; the builder angle moves into the second paragraph |
| L4 | Nothing said why operator plus builder matters | Added: "Because I have done this work from the phones up, the tools I build fit the way the work is actually done." |
| L5 | Rhythm triples and colon reveals across the copy | Rewritten; at most one list per block |
| L6 | New ids never named | `/projects#featured`, `#more`, `#agents`, and one id per featured slug (`#ask-ai-receptionist`, `#synapse-os`, `#brick-by-brick`, `#operations-agent`); `/about#story`, `#roles`, `#ai`, `#skills`. A check confirms every in-site link lands on a real id |
| L7 | Number check too narrow | Check any digit followed by %, +, "days", "minutes" or "seconds" outside role experience; also `llms.txt` agent line and page description |
| L8 | Showcase by touch and keyboard | A row is selected by hover, focus or tap; a separate link opens the write-up; all four screenshots are loaded up front |

Research rulings applied: opening is one to three plain sentences about the person; home is a map with depth one click away; numbers live inside the entry they prove; quiet calls to action; no stat counters, skill bars, "hire me" banners or employer logo rows.

Final order: copy files, home parts, About page, Projects page, nav and footer, head tags, checks.
