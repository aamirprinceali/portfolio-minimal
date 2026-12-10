import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll } from 'framer-motion'
import {
  ArrowDownToLine,
  ArrowRight,
  Code,
  Compass,
  Database,
  FileText,
  Phone,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { ledger, roles, skillGroups, links } from '../../data/content'
import { Button, Reveal, SectionHead } from './primitives'

// The small icon beside each skill group title (names come from content.ts)
export const groupIcons: Record<string, LucideIcon> = { Compass, Users, Database, Sparkles, Code, Workflow, FileText, Phone }

// A result like "92%" or "1 day": the number counts up once when it scrolls
// into view. The final value is in the page from the start, so it is correct
// for screen readers, search engines and reduced-motion users.
function CountUp({ value }: { value: string }) {
  const el = useRef<HTMLSpanElement>(null)
  const seen = useInView(el, { once: true, margin: '0px 0px -10% 0px' })
  const still = useReducedMotion()
  const [, num, rest] = value.match(/^(\d+)(.*)$/) ?? [null, null, value]

  useEffect(() => {
    if (!seen || still || !num || !el.current) return
    const node = el.current
    const run = animate(0, Number(num), {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: v => (node.textContent = Math.round(v) + rest),
    })
    return () => run.stop()
  }, [seen, still, num, rest])

  return <span ref={el}>{value}</span>
}

// Experience: a dated timeline of roles from the résumé, with the PDF download
// and core skills in a sidebar. The timeline's line fills in gold as you scroll
// down it, so you can see how far through the career you have read.
export default function Experience() {
  const timeline = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 65%', 'end 65%'] })

  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-rule bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <SectionHead
          id="experience"
          title="Experience"
          deck={
            <>
              Client operations across healthcare fintech, health tech, and behavioral health.{' '}
              <a href="/about#roles" className="ink-link whitespace-nowrap font-sans text-[0.9375rem] font-medium text-gold-ink">
                Read each role in depth
              </a>
            </>
          }
        />

        {/* Four results from the résumé, in one ruled strip */}
        <Reveal className="mb-14 md:mb-20">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-rule bg-rule md:grid-cols-4">
            {ledger.map(({ label, value, note }) => (
              <div key={label} className="flex flex-col bg-paper p-5">
                <dt className="order-2 mt-2 font-sans text-[0.8125rem] leading-snug text-body">{label}</dt>
                <dd className="tnum order-1 font-display text-[2.25rem] font-semibold leading-none text-ink">
                  <CountUp value={value} />
                </dd>
                <dd className="order-3 mt-1 font-sans text-[0.75rem] text-gold-ink">{note}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Timeline */}
          <ol ref={timeline} className="relative lg:col-span-8" aria-label="Roles">
            <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-rule md:left-[11.5rem]" />
            <motion.span
              aria-hidden
              style={{ scaleY: scrollYProgress }}
              className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-gold-ink md:left-[11.5rem]"
            />
            {roles.map((r, i) => (
              <Reveal as="li" key={r.title + r.dates} className="relative grid gap-2 pb-10 pl-8 md:grid-cols-[11.5rem_1fr] md:gap-0 md:pl-0">
                {/* Dot on the line; the current role is filled gold */}
                <span
                  aria-hidden
                  className={`absolute left-0 top-[0.55rem] h-[11px] w-[11px] rounded-full border-2 md:left-[calc(11.5rem-5px)] ${
                    i === 0 ? 'border-gold bg-gold' : 'border-rule bg-paper'
                  }`}
                />
                <p className="tnum font-sans text-[0.8125rem] font-medium text-muted md:pr-8 md:pt-1 md:text-right">
                  {r.dates}
                </p>
                <div className="md:pl-10">
                  <h3 className="font-display text-[1.75rem] font-semibold leading-tight text-ink">{r.title}</h3>
                  <p className="mt-1 font-sans text-[0.9375rem] font-medium text-gold-ink">
                    {r.company}
                    {r.note && <span className="font-normal text-muted"> · {r.note}</span>}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {r.bullets.map(b => (
                      <li key={b} className="relative max-w-[64ch] pl-5 font-body text-[0.975rem] leading-[1.7] text-body">
                        <span aria-hidden className="absolute left-0 top-[0.8em] h-px w-2.5 bg-gold-ink" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>

          {/* Sidebar */}
          <aside className="space-y-12 lg:col-span-4" aria-label="Résumé and skills">
            <Reveal className="rounded-[12px] border border-rule bg-surface p-6">
              <p className="font-display text-2xl font-semibold text-ink">Résumé</p>
              <p className="mt-1 font-sans text-[0.875rem] text-muted">Updated December 2026 · PDF</p>
              <Button href={links.resume} variant="ink" download className="mt-5 w-full">
                <ArrowDownToLine size={17} aria-hidden />
                Download résumé
              </Button>
            </Reveal>

            {/* Core skills only; the tools and the story behind each skill are on the About page */}
            <Reveal>
              <h3 className="flex items-center gap-2.5 border-b border-ink pb-2 font-display text-xl font-semibold italic text-ink">
                <Compass size={16} aria-hidden className="shrink-0 text-gold-ink" />
                Core skills
              </h3>
              <ul className="mt-3 flex flex-wrap gap-x-1.5 gap-y-1.5">
                {skillGroups[0].items.map(s => (
                  <li key={s} className="rounded-full bg-surface px-3 py-1 font-sans text-[0.8125rem] text-body">
                    {s}
                  </li>
                ))}
              </ul>
              <a
                href="/about#skills"
                className="arrow-link mt-5 inline-flex min-h-11 items-center gap-2 font-sans text-[0.9375rem] font-medium text-gold-ink"
              >
                <span className="ink-link">Every skill and system, explained</span>
                <ArrowRight size={16} aria-hidden />
              </a>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  )
}
