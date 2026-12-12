import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { fits } from '../../data/content'
import { icons } from './icons'
import { Reveal, SectionHead, easeOut } from './primitives'

// The small line icon in front of a role name
function RoleIcon({ icon }: { icon: string }) {
  const Icon = icons[icon]
  return <Icon size={20} strokeWidth={1.5} aria-hidden className="shrink-0" />
}

// "What are you hiring for?": the dark centerpiece of the homepage. The reader picks a role and sees the part of the
// résumé that matches it. A gold marker slides to the chosen role and the
// evidence on the right swaps with a short fade.
export default function Fit() {
  const [picked, setPicked] = useState(0)
  const fit = fits[picked]

  return (
    <section id="fit" aria-labelledby="fit-title" className="bg-ink py-20 text-cream md:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <SectionHead
          id="fit"
          title="What are you hiring for?"
          deck="Pick the role. I will show you the part of my experience that matches it."
          dark
        />

        <Reveal className="grid gap-10 md:grid-cols-12 md:gap-10">
          {/* The roles to choose from */}
          <ul className="md:col-span-5" aria-label="Roles">
            {fits.map((f, i) => (
              <li key={f.role} className="relative border-b border-cream/15 first:border-t">
                {/* The gold marker glides between rows */}
                {i === picked && (
                  <motion.span
                    layoutId="fit-marker"
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-[3px] bg-gold"
                    transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }}
                  />
                )}
                <button
                  type="button"
                  aria-pressed={i === picked}
                  onClick={() => setPicked(i)}
                  className={`flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-3 pl-5 pr-2 text-left font-display text-[1.5rem] font-semibold leading-tight transition-colors duration-200 md:text-[1.75rem] ${
                    i === picked ? 'text-gold' : 'text-cream/55 hover:text-cream'
                  }`}
                >
                  {/* Role icon and name; the icon takes the row's colour */}
                  <span className="flex items-center gap-3.5">
                    <RoleIcon icon={f.icon} />
                    {f.role}
                  </span>
                  <ArrowRight
                    size={18}
                    aria-hidden
                    className={`shrink-0 text-gold transition-[opacity,transform] duration-200 ${
                      i === picked ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* The evidence for the chosen role. The minimum height stops the page jumping between roles. */}
          <div className="md:col-span-7 md:min-h-[29rem] md:pl-6" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={fit.role}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: easeOut }}
              >
                <p className="max-w-[34ch] font-display text-[clamp(1.5rem,2.6vw,2rem)] font-medium italic leading-[1.25] text-cream">
                  {fit.lead}
                </p>
                <ul className="mt-7 space-y-3">
                  {fit.proof.map(line => (
                    <li key={line} className="relative max-w-[58ch] pl-6 font-body text-[1.0313rem] leading-[1.65] text-cream/85">
                      <span aria-hidden className="absolute left-0 top-[0.8em] h-px w-3 bg-gold" />
                      {line}
                    </li>
                  ))}
                </ul>
                <a
                  href={fit.more.href}
                  className="arrow-link mt-7 inline-flex min-h-11 items-center gap-2 font-sans text-[0.9375rem] font-medium text-gold"
                >
                  <span className="ink-link">{fit.more.label}</span>
                  <ArrowRight size={16} aria-hidden />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
