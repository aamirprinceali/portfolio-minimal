import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { glance, pitch, whatIDo } from '../../data/content'
import { icons } from './icons'
import { Button, Reveal, SectionHead } from './primitives'

// One paragraph of the pitch. It starts soft and comes up to full strength as
// you scroll to it, so the eye is led down the story a paragraph at a time.
function Line({
  progress,
  range,
  className,
  children,
}: {
  progress: MotionValue<number>
  range: [number, number]
  className: string
  children: ReactNode
}) {
  // 0.45 keeps the waiting text readable; reduced-motion users get full strength
  const opacity = useTransform(progress, range, [useReducedMotion() ? 1 : 0.45, 1])
  return (
    <motion.p style={{ opacity }} className={className}>
      {children}
    </motion.p>
  )
}

// About, the homepage summary: a short account with no statistics, quick
// facts beside it, three lines on the kinds of work I do, and one route into
// the full About page.
export default function About() {
  const story = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: story, offset: ['start 85%', 'end 60%'] })
  const lines = [pitch.opener, ...pitch.paragraphs]

  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <SectionHead id="about" title={pitch.title} />

        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div ref={story} className="md:col-span-7">
            {lines.map((text, i) => (
              <Line
                key={i}
                progress={scrollYProgress}
                range={[i / lines.length, (i + 1) / lines.length]}
                className={
                  i === 0
                    ? 'mb-8 max-w-[32ch] font-display text-[clamp(1.625rem,3vw,2.25rem)] font-medium leading-[1.25] text-ink'
                    : 'mb-5 max-w-[60ch] font-body text-[1.0625rem] leading-[1.8] text-body md:text-[1.125rem]'
                }
              >
                {text}
              </Line>
            ))}

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/about" variant="ink">
                More about me
                <ArrowRight size={17} aria-hidden />
              </Button>
            </div>
          </div>

          {/* Quick facts: where I am now and what I am a fit for */}
          <Reveal as="div" className="md:col-span-5 lg:col-span-4 lg:col-start-9">
            <h3 className="border-b border-ink pb-2 font-display text-xl font-semibold italic text-ink">At a glance</h3>
            <dl>
              {glance.map(({ k, icon, v }) => {
                const Icon = icons[icon]
                return (
                  <div key={k} className="border-b border-rule py-4">
                    <dt className="label flex items-center gap-2 text-gold-ink">
                      <Icon size={14} strokeWidth={1.75} aria-hidden className="shrink-0" />
                      {k}
                    </dt>
                    <dd className="mt-1.5 font-sans text-[0.9375rem] leading-relaxed text-ink">{v}</dd>
                  </div>
                )
              })}
            </dl>
          </Reveal>
        </div>

        {/* What I do, in three lines */}
        <ul className="mt-16 grid gap-x-10 gap-y-8 md:mt-20 md:grid-cols-3">
          {whatIDo.map((w, i) => {
            const Icon = icons[w.icon]
            return (
              <Reveal as="li" key={w.head} delay={i * 0.06} className="border-t border-ink pt-5">
                <h3 className="flex items-center gap-2.5 font-display text-[1.625rem] font-semibold leading-tight text-ink">
                  <Icon size={18} strokeWidth={1.5} aria-hidden className="shrink-0 text-gold-ink" />
                  {w.head}
                </h3>
                <p className="mt-2.5 max-w-[40ch] font-body text-[0.9688rem] leading-[1.7] text-body">{w.body}</p>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
