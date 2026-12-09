# More about me page: implementation plan

**Goal:** Add a long-read page at `/about` that sells Aamir to recruiters (roles in depth, AI work, industries, every résumé skill explained, every system, leadership), and link to it from the homepage. Replace "5+ years" with "years of".

**Approach:** The site is a single React page with `react-router-dom` already wrapped around it. Add two routes in `App.tsx` (`/` and `/about`). Copy lives in `src/data/about.ts`, layout in `src/pages/AboutPage.tsx`, built only from the existing primitives and tokens (ink, paper, gold, Cormorant/Lora/DM Sans). Links between pages are plain `<a>` tags (full load), so there is no scroll state to manage.

**Source of truth:** Résumé v9 wording already in `src/data/content.ts`. Nothing new is invented: no new numbers, no testimonials, no descriptions of what an employer sells beyond the industry labels already on the site.

## Tasks
1. `src/data/content.ts`: bio line "5+ years" becomes "years of experience". Same in `index.html` JSON-LD.
2. `src/data/about.ts`: page copy (intro, four roles in depth, AI, industries, 17 skills in five groups, what each tool group is used for, leading and working with me, fit).
3. `src/pages/AboutPage.tsx`: dark header with contents, then sections. Sets its own title and description.
4. `src/App.tsx`: routes, plus scroll to `#hash` after first render (sections do not exist when the browser first looks for the hash).
5. `Nav.tsx`, `Footer.tsx`: section links become `/#id` off the homepage; add "More about me".
6. `About.tsx`, `Experience.tsx`: entry links to the new page.
7. `vercel.json`: send `/about` to `index.html`. `public/sitemap.xml`: add `/about`.
8. Verify: `npm run build`; every one of the 17 core skills and every tool appears on `/about` (script check); browser at 1440, 1024, 768, 390; no sideways scroll; no console errors.

## Self-review (single pass)
- Risk: `/about` 404s on Vercel on direct load. Covered by task 7. Vite preview already falls back.
- Risk: `/#experience` from the about page lands at the top. Covered by task 4.
- Risk: copy overstates. Rule: each claim maps to a résumé bullet or existing site text; first-person "how I work" lines are flagged to Aamir for sign-off.
- Risk: seven nav items overflow at 1024. Check in task 8.
- Not in scope: llms.txt, schema for the new page, og image (queued SEO pass).
