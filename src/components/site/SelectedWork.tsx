import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { selected } from '../../data/content'
import { icons } from './icons'
import { Button, Reveal, SectionHead } from './primitives'

// Selected work on the homepage: the four featured projects as short previews.
// On a wide screen the list sits on the left and one screenshot on the right;
// moving through the list (mouse, keyboard or tap) swaps the screenshot and
// slides a gold marker to the current row. On a phone each project is its own
// card with its screenshot. Every row links to the full write-up on /projects.
export default function SelectedWork() {
  const [current, setCurrent] = useState(0)

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-rule bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <SectionHead
          id="projects"
          title="Selected work"
          deck="Three things I built and run, and one agent from my day job. Each opens a full write-up."
        />

        <div className="grid gap-10 md:grid-cols-12">
          {/* The list of projects */}
          <ol className="md:col-span-5">
            {selected.map((p, i) => {
              const Icon = icons[p.icon]
              const on = i === current
              return (
                <Reveal
                  as="li"
                  key={p.slug}
                  delay={i * 0.05}
                  className="relative border-t border-rule py-7 first:border-t-0 first:pt-0 md:py-6 md:pl-6 md:first:pt-6"
                >
                  {/* Selecting a row: hover, keyboard focus or tap */}
                  <div onPointerEnter={() => setCurrent(i)} onFocus={() => setCurrent(i)} onClick={() => setCurrent(i)}>
                    {on && (
                      <motion.span
                        layoutId="work-marker"
                        aria-hidden
                        className="absolute bottom-6 left-0 top-6 hidden w-[2px] bg-gold-ink md:block"
                        transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }}
                      />
                    )}

                    {/* Phone only: each project carries its own screenshot */}
                    <a href={`/projects#${p.slug}`} tabIndex={-1} aria-hidden className="shot mb-5 block md:hidden">
                      <img
                        src={p.image.src}
                        alt=""
                        width={1600}
                        height={1000}
                        loading="lazy"
                        decoding="async"
                        className="block aspect-[16/10] w-full object-cover object-top"
                      />
                    </a>

                    <p className="flex items-center gap-2 font-sans text-[0.8125rem] text-muted">
                      <Icon size={15} strokeWidth={1.75} aria-hidden className="shrink-0 text-gold-ink" />
                      {p.kind}
                    </p>
                    <h3 className="mt-1.5 font-display text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.01em]">
                      <a
                        href={`/projects#${p.slug}`}
                        className={`transition-colors duration-200 ${on ? 'md:text-gold-ink' : ''} text-ink`}
                      >
                        <span className="ink-link">{p.title}</span>
                      </a>
                    </h3>
                    <p className="mt-2.5 max-w-[52ch] font-body text-[0.9688rem] leading-[1.7] text-body">{p.blurb}</p>
                    <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-sans text-[0.875rem] font-medium">
                      <a href={`/projects#${p.slug}`} className="arrow-link inline-flex min-h-11 items-center gap-1.5 text-gold-ink">
                        <span className="ink-link">Read the write-up</span>
                        <ArrowRight size={15} aria-hidden />
                      </a>
                      {p.link && (
                        <a
                          href={p.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-1 text-ink"
                        >
                          <span className="ink-link">{p.link.label}</span>
                          <ArrowUpRight size={15} aria-hidden className="text-gold-ink" />
                        </a>
                      )}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </ol>

          {/* Wide screens: one frame, four screenshots stacked, the current one on top */}
          <div className="hidden md:col-span-7 md:block">
            <figure className="sticky top-24">
              <div className="shot relative aspect-[16/10]">
                {selected.map((p, i) => (
                  <img
                    key={p.slug}
                    src={p.image.src}
                    alt={i === current ? p.image.alt : ''}
                    aria-hidden={i !== current}
                    data-on={i === current}
                    width={1600}
                    height={1000}
                    decoding="async"
                    className="stack-shot absolute inset-0 h-full w-full object-cover object-top"
                  />
                ))}
              </div>
              {/* The caption line keeps its height so nothing jumps when a project has no note */}
              <figcaption className="mt-3 min-h-5 font-sans text-[0.8125rem] text-muted" aria-live="polite">
                {selected[current].title}
                {selected[current].image.caption && ` · ${selected[current].image.caption}`}
              </figcaption>
            </figure>
          </div>
        </div>

        <Reveal className="mt-14 flex flex-col items-start gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[52ch] font-body text-[1.0625rem] leading-relaxed text-body">
            There is more: the reporting system my team works from, a national recovery housing directory, and the
            agents and automations that run in the background.
          </p>
          <Button href="/projects" variant="ink" className="shrink-0">
            See all projects
            <ArrowRight size={17} aria-hidden />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
