import { bio, ledger, education, certifications } from '../../data/content'
import { ArrowRight } from 'lucide-react'
import { Button, Reveal, SectionHead } from './primitives'

// About: a short summary on the left. On the right, four results from the
// résumé, then education and certifications.
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <SectionHead id="about" title="About" />

        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          {/* Summary: the first paragraph opens with a large drop capital, like a magazine feature */}
          <Reveal className="md:col-span-7">
            {bio.map((para, i) => (
              <p
                key={i}
                className={`mb-5 max-w-[62ch] font-body leading-[1.8] ${
                  i === bio.length - 1 ? 'text-[0.9375rem] text-muted' : 'text-[1.0625rem] text-body md:text-[1.125rem]'
                } ${i === 0 ? 'drop-cap' : ''}`}
              >
                {para}
              </p>
            ))}
            {/* The long version: roles in depth, AI work, every skill and system */}
            <Button href="/about" variant="ink" className="mt-4">
              More about me
              <ArrowRight size={17} aria-hidden />
            </Button>
          </Reveal>

          <aside className="space-y-10 md:col-span-5 lg:col-span-4 lg:col-start-9" aria-label="At a glance">
            {/* Results */}
            <Reveal>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-rule bg-rule">
                {ledger.map(({ label, value, note }) => (
                  <div key={label} className="flex flex-col bg-paper p-5">
                    <dt className="order-2 mt-2 font-sans text-[0.8125rem] leading-snug text-body">{label}</dt>
                    <dd className="tnum order-1 font-display text-[2.25rem] font-semibold leading-none text-ink">{value}</dd>
                    <dd className="order-3 mt-1 font-sans text-[0.75rem] text-gold-ink">{note}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Education */}
            <Reveal>
              <h3 className="border-b border-ink pb-2 font-display text-xl font-semibold italic text-ink">Education</h3>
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

            {/* Certifications */}
            <Reveal>
              <h3 className="border-b border-ink pb-2 font-display text-xl font-semibold italic text-ink">
                Certifications
              </h3>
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
  )
}
