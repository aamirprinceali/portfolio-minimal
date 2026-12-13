import { useEffect } from 'react'
import { ArrowDownToLine, ArrowLeft, ArrowRight, CalendarDays, Mail } from 'lucide-react'
import { certifications, education, hero, links, skillGroups } from '../data/content'
import { aboutIntro, aiWork, industriesNote, roleStories, skillStories, story, systemUse } from '../data/about'
import { groupIcons } from '../components/site/Experience'
import { Button, Chip, Reveal, SectionHead } from '../components/site/primitives'

// Shared page width and side padding, same as every homepage section
const wrap = 'mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10'

// Small italic heading with a rule under it (same style as the homepage sidebars)
const ruledHead = 'border-b border-ink pb-2 font-display text-xl font-semibold italic text-ink'

// About: the one in-depth page. A dark opening, then four parts: where I
// started, each role in depth (the only place on this page with numbers), how
// I work with AI, and skills and tools. Ends with the résumé and contact
// buttons. The short summary lives on the homepage only.
export default function AboutPage() {
  // This page has its own browser-tab title and search description
  useEffect(() => {
    document.title = aboutIntro.metaTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', aboutIntro.metaDescription)
  }, [])

  // The tools from the résumé (everything except the "Core" skills group)
  const toolGroups = skillGroups.filter(g => g.label !== 'Core')
  const aiTools = skillGroups.find(g => g.label === 'AI & Automation')?.items ?? []

  return (
    <>
      {/* ── Opening: title and one line on what is here ── */}
      <header className="bg-ink text-cream">
        <div className={`${wrap} pb-16 pt-28 md:pb-20 md:pt-36`}>
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-2 font-sans text-[0.8125rem] tracking-[0.04em] text-cream-dim hover:text-cream"
          >
            <ArrowLeft size={15} aria-hidden />
            <span className="ink-link">Back to the homepage</span>
          </a>
          <h1 className="mt-4 font-display text-[clamp(3rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.02em] text-gold">
            {aboutIntro.title}
          </h1>
          <span aria-hidden className="mt-7 block h-px w-16 bg-gold" />
          <p className="mt-7 max-w-[52ch] font-body text-[clamp(1.125rem,1.9vw,1.375rem)] leading-[1.55] text-cream">
            {aboutIntro.standfirst}
          </p>
        </div>
      </header>

      {/* ── 1. Where I started ── */}
      <section id="story" aria-labelledby="story-title" className="bg-paper py-20 md:py-28">
        <div className={wrap}>
          <SectionHead id="story" title="Where I started" />
          <div className="grid gap-12 md:grid-cols-12 md:gap-10">
            <Reveal className="md:col-span-7">
              {story.map((para, i) => (
                <p
                  key={i}
                  className={`mb-5 max-w-[62ch] font-body text-[1.0625rem] leading-[1.8] text-body md:text-[1.125rem] ${
                    i === 0 ? 'drop-cap' : ''
                  }`}
                >
                  {para}
                </p>
              ))}
            </Reveal>

            {/* Beside the story: current roles, education, certificates */}
            <aside className="space-y-10 md:col-span-5 lg:col-span-4 lg:col-start-9" aria-label="At a glance">
              <Reveal>
                <h3 className={ruledHead}>Now</h3>
                <ul className="mt-1">
                  {hero.roles.map(r => (
                    <li key={r.text} className="border-b border-rule py-3 font-sans text-[0.9375rem] text-ink">
                      {r.text}
                    </li>
                  ))}
                  <li className="border-b border-rule py-3 font-sans text-[0.9375rem] text-ink">{hero.location}</li>
                </ul>
              </Reveal>
              <Reveal>
                <h3 className={ruledHead}>Education</h3>
                <ul className="mt-1">
                  {education.map(e => (
                    <li key={e.title} className="flex items-end border-b border-rule py-3">
                      <span>
                        <span className="block font-sans text-[0.9375rem] font-medium text-ink">{e.title}</span>
                        <span className="block font-sans text-[0.8125rem] text-muted">{e.place}</span>
                      </span>
                      <span aria-hidden className="leader text-muted" />
                      <span className="tnum font-sans text-[0.875rem] text-body">{e.year}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal>
                <h3 className={ruledHead}>Certificates</h3>
                <ul className="mt-1">
                  {certifications.map(c => (
                    <li key={c} className="border-b border-rule py-3 font-sans text-[0.9375rem] text-ink">
                      {c}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* ── 2. Each role in depth: company and dates on the left, the story on the right ── */}
      <section id="roles" aria-labelledby="roles-title" className="border-t border-rule bg-surface py-20 md:py-28">
        <div className={wrap}>
          <SectionHead
            id="roles"
            title="Experience in depth"
            deck="What I owned in each role, and what changed while I was there."
          />
          <div>
            {roleStories.map((r, i) => (
              <Reveal
                as="article"
                key={r.company}
                className={`grid gap-6 py-12 md:grid-cols-12 md:gap-10 ${i === 0 ? 'pt-0' : 'border-t border-rule'}`}
              >
                <div className="md:col-span-4">
                  <p className="tnum font-sans text-[0.8125rem] font-medium text-muted">{r.dates}</p>
                  <h3 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1] tracking-[-0.01em] text-ink">
                    {r.company}
                  </h3>
                  <p className="mt-2 font-sans text-[0.9375rem] font-medium text-gold-ink">{r.title}</p>
                  {r.note && <p className="mt-1 font-sans text-[0.8125rem] text-muted">{r.note}</p>}
                  <p className="label mt-5 text-muted">{r.industry}</p>
                </div>
                <div className="md:col-span-8">
                  {r.paragraphs.map(p => (
                    <p key={p} className="mb-4 max-w-[64ch] font-body text-[1.0313rem] leading-[1.8] text-body">
                      {p}
                    </p>
                  ))}
                  {/* What the job left me with */}
                  <p className="mt-7 max-w-[64ch] border-l-2 border-gold pl-5 font-display text-[1.375rem] font-medium italic leading-snug text-ink">
                    <span className="label mb-1.5 block not-italic text-gold-ink">What I took from it</span>
                    {r.carried}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          {/* One line on what stayed the same from job to job */}
          <Reveal>
            <p className="mt-6 max-w-[46ch] border-t border-rule pt-10 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-medium italic leading-[1.3] text-ink">
              {industriesNote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── 3. How I work with AI (dark) ── */}
      <section id="ai" aria-labelledby="ai-title" className="bg-ink py-20 text-cream md:py-28">
        <div className={wrap}>
          <SectionHead
            id="ai"
            dark
            title="How I work with AI"
            deck="Tools I have built and shipped, and the rules I build them by."
          />
          <div className="grid gap-14 md:grid-cols-12 md:gap-10">
            <Reveal className="md:col-span-7">
              {aiWork.paragraphs.map(p => (
                <p key={p} className="mb-5 max-w-[62ch] font-body text-[1.0625rem] leading-[1.8] text-cream/90">
                  {p}
                </p>
              ))}
              <a
                href="/projects#agents"
                className="mt-2 inline-flex min-h-11 items-center gap-2 font-sans text-[0.9375rem] font-medium text-gold"
              >
                <span className="ink-link">See the agents and automations</span>
                <ArrowRight size={16} aria-hidden />
              </a>
            </Reveal>

            <aside className="space-y-10 md:col-span-5 lg:col-span-4 lg:col-start-9" aria-label="How I build with AI">
              <Reveal>
                <ol>
                  {aiWork.rules.map((rule, i) => (
                    <li key={rule.head} className="flex gap-4 border-t border-cream/15 py-5">
                      <span className="tnum w-5 shrink-0 pt-1 font-sans text-[0.75rem] text-gold">{String(i + 1).padStart(2, '0')}</span>
                      <span>
                        <span className="block font-display text-[1.375rem] font-semibold leading-tight text-cream">
                          {rule.head}
                        </span>
                        <span className="mt-1 block font-sans text-[0.875rem] leading-relaxed text-cream-dim">{rule.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </Reveal>
              <Reveal>
                <h3 className="font-display text-xl font-semibold italic text-cream">Tools</h3>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="AI tools">
                  {aiTools.map(t => (
                    <Chip key={t} dark>
                      {t}
                    </Chip>
                  ))}
                </ul>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* ── 4. Skills and tools: the résumé skills explained, then every tool and what it is for ── */}
      <section id="skills" aria-labelledby="skills-title" className="bg-paper py-20 md:py-28">
        <div className={wrap}>
          <SectionHead
            id="skills"
            title="Skills and tools"
            deck="The skills on my résumé, grouped, with where each one comes from. The tools follow."
          />
          <div>
            {skillStories.map((s, i) => (
              <Reveal
                key={s.head}
                className={`grid gap-4 py-10 md:grid-cols-12 md:gap-10 ${i === 0 ? 'pt-0' : 'border-t border-rule'}`}
              >
                <div className="md:col-span-4">
                  <p className="label text-gold-ink">{s.kind}</p>
                  <h3 className="mt-2 font-display text-[clamp(1.75rem,2.8vw,2.25rem)] font-semibold leading-[1.05] text-ink">
                    {s.head}
                  </h3>
                </div>
                <div className="md:col-span-8">
                  <p className="max-w-[64ch] font-body text-[1.0313rem] leading-[1.8] text-body">{s.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${s.head}: résumé skills`}>
                    {s.skills.map(k => (
                      <Chip key={k}>{k}</Chip>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <h3 className={`${ruledHead} mt-16 md:mt-20`}>Tools I use</h3>
          <div className="grid gap-x-10 md:grid-cols-2">
            {toolGroups.map(g => {
              const Icon = groupIcons[g.icon]
              return (
                <Reveal key={g.label} className="border-b border-rule py-7">
                  <h3 className="flex items-center gap-2.5 font-display text-[1.5rem] font-semibold leading-tight text-ink">
                    <Icon size={17} aria-hidden className="shrink-0 text-gold-ink" />
                    {g.label}
                  </h3>
                  <p className="mt-2 max-w-[52ch] font-body text-[0.9688rem] leading-[1.7] text-body">{systemUse[g.label]}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {g.items.map(t => (
                      <li key={t} className="rounded-full bg-surface px-3 py-1 font-sans text-[0.8125rem] text-body">
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Closing: three ways to follow up ── */}
      <section aria-labelledby="next-title" className="bg-ink py-20 text-cream md:py-24">
        <div className={wrap}>
          <Reveal>
            <h2
              id="next-title"
              className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-[1] tracking-[-0.015em] text-gold"
            >
              Get in touch
            </h2>
            <p className="mt-6 max-w-[56ch] font-body text-[clamp(1.0625rem,1.7vw,1.25rem)] leading-[1.65] text-cream">
              The résumé has all of this on one page. I am glad to talk through any of it.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={links.resume} download>
                <ArrowDownToLine size={17} aria-hidden />
                Download résumé
              </Button>
              <Button href={`mailto:${links.email}`} variant="outline-dark">
                <Mail size={17} aria-hidden />
                Email me
              </Button>
              <Button href={links.booking} variant="outline-dark" external>
                <CalendarDays size={17} aria-hidden />
                Book a call
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
