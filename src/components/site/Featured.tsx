import { ArrowUpRight } from 'lucide-react'
import { selected } from '../../data/content'
import { icons } from './icons'
import { Chip, Reveal, SectionHead } from './primitives'

// Featured work on the projects page: the four projects from the homepage,
// each with the fuller account. Screenshot on one side, the write-up on the
// other, and the sides swap from one project to the next. Each project's id is
// its slug, so the homepage can link straight to it.
export default function Featured() {
  return (
    <section id="featured" aria-labelledby="featured-title" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <SectionHead
          id="featured"
          title="Featured work"
          deck="Three things I built and run, and one agent from my day job. Employer tools are shown with fictional sample data."
        />

        <div className="space-y-20 md:space-y-28">
          {selected.map((p, i) => {
            const Icon = icons[p.icon]
            const img = (
              <img
                src={p.image.src}
                alt={p.image.alt}
                width={1600}
                height={1000}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            )
            return (
              <article
                key={p.slug}
                id={p.slug}
                aria-labelledby={`${p.slug}-title`}
                className="grid scroll-mt-24 items-start gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Screenshot; a live project's screenshot opens the site */}
                <Reveal className={`lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <figure>
                    {p.link ? (
                      <a
                        href={p.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${p.link.label}`}
                        className="shot shot-link block"
                      >
                        {img}
                      </a>
                    ) : (
                      <div className="shot">{img}</div>
                    )}
                    {p.image.caption && (
                      <figcaption className="mt-3 font-sans text-[0.8125rem] text-muted">{p.image.caption}</figcaption>
                    )}
                  </figure>
                </Reveal>

                {/* The write-up */}
                <Reveal delay={0.06} className="lg:col-span-5">
                  <p className="flex items-center gap-2 font-sans text-[0.8125rem] text-muted">
                    <Icon size={15} strokeWidth={1.75} aria-hidden className="shrink-0 text-gold-ink" />
                    {p.kind}
                  </p>
                  <h3
                    id={`${p.slug}-title`}
                    className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1] tracking-[-0.01em] text-ink"
                  >
                    {p.title}
                  </h3>
                  <dl className="mt-6 space-y-5">
                    {p.detail.map(({ k, v }) => (
                      <div key={k}>
                        <dt className="label text-gold-ink">{k}</dt>
                        <dd className="mt-1.5 max-w-[60ch] font-body leading-[1.7] text-body">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
                    {p.tags.map(t => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </ul>
                  {p.link && (
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-sans text-[0.9375rem] font-medium text-ink"
                    >
                      <span className="ink-link">Visit {p.link.label}</span>
                      <ArrowUpRight size={16} aria-hidden className="text-gold-ink" />
                    </a>
                  )}
                </Reveal>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
