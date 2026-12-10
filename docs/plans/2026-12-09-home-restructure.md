# Homepage restructure: implementation plan

**Goal:** The homepage carries only the strongest qualifying material and pulls readers into two detail pages (About, Projects). Cleaner dropdown nav, a real footer, a color portrait, warmer copy, purposeful motion, and one memorable feature.

**Look:** unchanged ink / paper / gold editorial design and fonts. One animation library (framer-motion, already installed) plus CSS.

## Pages
- `/` Hero, The short version (elevator pitch, no statistics), What are you hiring for? (role picker), Experience (results strip, timeline, core skills), Top three projects (cards), Contact.
- `/about` existing long page. "Where I fit" rewritten to be more versatile.
- `/projects` new: case studies, six builds, agents, earlier projects, Brick by Brick (existing components, moved off the homepage).

## Tasks
1. `content.ts`: new `sections`, `pitch`, `glance`, `fits` (role picker), `topProjects`. `about.ts`: closing rewrite, one stale sentence.
2. `About.tsx` becomes the pitch. New `Fit.tsx` (role picker). New `ProjectsTeaser.tsx`.
3. `Experience.tsx`: results strip on top, sidebar trimmed to résumé + core skills + link to About.
4. `Hero.tsx`: color portrait, button target.
5. `Nav.tsx`: two dropdowns (About, Projects), grouped phone menu. `Footer.tsx`: columns.
6. `pages/ProjectsPage.tsx`, route in `App.tsx`, `vercel.json` rewrite, sitemap.
7. `primitives.tsx` + `index.css`: button icon nudge, card hover, dropdown transition. Hover effects only on mouse devices; reduced motion gets static states.
8. Verify: build; every homepage link resolves; 1440, 1024, 768, 390; no sideways scroll; console clean; keyboard can open and leave the dropdowns.

## Self-review (single pass)
- Risk: role picker claims more than the résumé. Rule: every proof line is a résumé bullet reworded; "Implementation" says plainly it is the same work under another name.
- Risk: dimmed pitch text unreadable if scroll tracking fails. Floor opacity kept readable; reduced motion shows full text.
- Risk: dropdown unusable on touch or keyboard. Click toggles, Escape and focus-out close, phone menu lists every link flat.
- Risk: `/projects` 404 on direct load. Rewrite added.
- Not in scope: schema and llms.txt for the new pages (queued SEO pass), page-to-page transitions.
