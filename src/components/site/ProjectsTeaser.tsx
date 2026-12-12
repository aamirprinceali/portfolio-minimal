import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { topProjects } from '../../data/content'
import { icons } from './icons'
import { Button, Reveal, SectionHead } from './primitives'

// The small line icon in front of a card's kind label
function KindIcon({ icon }: { icon: string }) {
  const Icon = icons[icon]
  return <Icon size={14} strokeWidth={1.75} aria-hidden className="shrink-0 translate-y-[2px] text-gold-ink" />
}

// Top three projects on the homepage. Each card is one big link to the full
// write-up: on hover it lifts a little, the screenshot zooms inside its frame
// and a gold arrow appears. The button below opens every project.
export default function ProjectsTeaser() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-rule bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <SectionHead
          id="projects"
          title="Three things I built"
          deck="I build the tools my work runs on. Start with these three."
        />

        <ul className="grid gap-x-8 gap-y-12 md:grid-cols-3">
          {topProjects.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.06}>
              <a href={p.href} className="card-link group block">
                <div className="shot relative">
                  <img
                    src={p.image.src}
                    alt={p.image.alt}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[16/10] w-full object-cover object-top"
                  />
                  <span aria-hidden className="card-arrow absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <p className="mt-5 flex items-baseline gap-3 font-sans text-[0.8125rem] text-muted">
                  <span aria-hidden className="tnum font-display text-[1.75rem] font-semibold italic leading-none text-gold-ink">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {/* What kind of build it is, with its icon */}
                  <span className="flex items-baseline gap-1.5">
                    <KindIcon icon={p.icon} />
                    <span>
                      {p.kind}
                      {p.note && ` · ${p.note}`}
                    </span>
                  </span>
                </p>
                <h3 className="mt-1.5 font-display text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.01em] text-ink">
                  <span className="ink-link">{p.title}</span>
                </h3>
                <p className="mt-3 font-body text-[0.9688rem] leading-[1.7] text-body">{p.pitch}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-[0.875rem] font-medium text-gold-ink">
                  Read the full write-up
                  <ArrowRight size={15} aria-hidden className="card-go" />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-14 flex flex-col items-start gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[52ch] font-body text-[1.0625rem] leading-relaxed text-body">
            There are more: a national recovery housing directory, a voice AI engine, a rental business, and the agents
            that run in the background.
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
