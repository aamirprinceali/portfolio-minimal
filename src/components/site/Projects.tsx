import { ArrowUpRight } from 'lucide-react'
import { builds, moreProjects, links, type Build } from '../../data/content'
import { Chip, Reveal, SectionHead } from './primitives'

// One project: screenshot on top, then what it is, what I built, the tools,
// and a link when the project is public. A linked screenshot zooms slightly
// inside its frame on hover.
function Plate({ b }: { b: Build }) {
  const img = (
    <img
      src={b.image.src}
      alt={b.image.alt}
      width={1600}
      height={1000}
      loading="lazy"
      decoding="async"
      className="block h-auto w-full"
    />
  )
  return (
    <article aria-labelledby={`build-${b.slug}`}>
      <figure>
        {b.link ? (
          <a
            href={b.link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${b.link.label}`}
            className="shot shot-link block"
          >
            {img}
          </a>
        ) : (
          <div className="shot">{img}</div>
        )}
      </figure>

      {/* The sample-data note sits on this line so titles in a row stay level */}
      <p className="mt-6 font-sans text-[0.8125rem] text-muted">
        {b.kind}
        {b.image.caption && ` · ${b.image.caption}`}
      </p>
      <h3
        id={`build-${b.slug}`}
        className="mt-1.5 font-display text-[clamp(1.625rem,2.6vw,2rem)] font-semibold leading-[1.05] tracking-[-0.01em] text-ink"
      >
        {b.title}
      </h3>
      <p className="mt-3 max-w-[56ch] font-body leading-[1.7] text-ink">{b.summary}</p>
      <p className="mt-2 max-w-[56ch] font-body text-[0.9688rem] leading-[1.7] text-body">{b.built}</p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
        {b.tags.map(t => (
          <Chip key={t}>{t}</Chip>
        ))}
      </ul>
      {b.link && (
        <a
          href={b.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-sans text-[0.9375rem] font-medium text-ink"
        >
          <span className="ink-link">{b.link.label}</span>
          <ArrowUpRight size={16} aria-hidden className="text-gold-ink" />
        </a>
      )}
    </article>
  )
}

// More projects: everything beyond the four featured ones, each with a
// screenshot, two to a row. Below them, a compact index of earlier projects.
export default function Projects() {
  return (
    <section id="more" aria-labelledby="more-title" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <SectionHead
          id="more"
          title="More projects"
          deck="The reporting system my team works from, an app for sober living homes, a national directory, a local rental company, and the hub I run it all from."
        />

        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-20">
          {builds.map(b => (
            <Reveal key={b.slug}>
              <Plate b={b} />
            </Reveal>
          ))}
        </div>

        {/* Earlier projects: one row each, name, one line, tech, link */}
        <Reveal className="mt-20 md:mt-28">
          <h3 className="border-b border-ink pb-2 font-display text-xl font-semibold italic text-ink">Earlier projects</h3>
          <ul>
            {moreProjects.map(p => (
              <li
                key={p.title}
                className="grid gap-1 border-b border-rule py-5 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <h4 className="font-display text-[1.375rem] font-semibold leading-tight text-ink md:col-span-3">{p.title}</h4>
                <p className="font-body text-[0.9875rem] leading-[1.65] text-body md:col-span-5">{p.desc}</p>
                <p className="font-sans text-[0.8125rem] text-muted md:col-span-2">{p.tech}</p>
                <div className="whitespace-nowrap md:col-span-2 md:text-right">
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.linkLabel}: ${p.title}`}
                      className="inline-flex items-center gap-1 font-sans text-[0.8125rem] font-medium text-gold-ink"
                    >
                      <span className="ink-link">{p.linkLabel}</span>
                      <ArrowUpRight size={14} aria-hidden />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <p className="mt-6 font-sans text-[0.875rem] text-muted">
          More code on{' '}
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="ink-link text-ink">
            GitHub
          </a>
          . Client and internal tools stay private.
        </p>
      </div>
    </section>
  )
}
