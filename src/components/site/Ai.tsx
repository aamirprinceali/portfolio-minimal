import { ArrowRight, ArrowUpRight, Award } from 'lucide-react'
import { agents, aiHome, certifications, stack } from '../../data/content'
import { aiWork } from '../../data/about'
import { icons } from './icons'
import { Chip, Reveal, SectionHead } from './primitives'

const ruledHead = 'border-b border-cream/25 pb-2 font-display text-xl font-semibold italic text-cream'

// "How I put AI to work": the dark section right under the pitch. On the left
// are the three rules every tool I build follows; on the right are the agents
// themselves, with the tools and certificates under the rules. Every fact here is
// also on /about and /projects: this is the short version for someone hiring
// for an AI role.
export default function Ai() {
  return (
    <section id="ai" aria-labelledby="ai-title" className="bg-ink py-20 text-cream md:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <SectionHead id="ai" title={aiHome.title} deck={aiHome.deck} dark />

        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          {/* Left: the three rules, each with its icon */}
          <Reveal className="md:col-span-5">
            <h3 className={ruledHead}>How every tool behaves</h3>
            <ol>
              {aiWork.rules.map((rule, i) => {
                const Icon = icons[aiHome.ruleIcons[i]]
                return (
                  <li key={rule.head} className="flex gap-4 border-b border-cream/15 py-5">
                    <Icon size={22} strokeWidth={1.5} aria-hidden className="mt-1 shrink-0 text-gold" />
                    <div>
                      <p className="font-display text-[1.5rem] font-semibold leading-tight text-cream">{rule.head}</p>
                      <p className="mt-1.5 max-w-[38ch] font-body text-[1rem] leading-[1.65] text-cream/80">{rule.body}</p>
                    </div>
                  </li>
                )
              })}
            </ol>

            {/* The tools behind them, and the certificates */}
            <h4 className="label mt-10 text-cream-dim">Built with</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {stack.map(tool => (
                <Chip key={tool} dark>
                  {tool}
                </Chip>
              ))}
            </ul>
            <h4 className="label mt-8 text-cream-dim">Certificates</h4>
            <ul className="mt-3 space-y-1.5">
              {certifications.map(c => (
                <li key={c} className="flex items-center gap-2.5 font-sans text-[0.9375rem] text-cream/85">
                  <Award size={15} strokeWidth={1.5} aria-hidden className="shrink-0 text-gold" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Right: the agents, one per row. Public ones link out. */}
          <Reveal delay={0.08} className="md:col-span-7 md:pl-6">
            <h3 className={ruledHead}>Agents I have built</h3>
            <ul>
              {agents.map(a => {
                const Icon = icons[a.icon]
                return (
                  <li key={a.name} className="flex gap-4 border-b border-cream/15 py-4">
                    <Icon size={18} strokeWidth={1.5} aria-hidden className="mt-[0.2rem] shrink-0 text-gold" />
                    <div>
                      <p className="font-sans text-[1rem] font-semibold text-cream">
                        {a.href ? (
                          <a
                            href={a.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="arrow-link inline-flex items-center gap-1 hover:text-gold"
                          >
                            <span className="ink-link">{a.name}</span>
                            <ArrowUpRight size={15} aria-hidden className="text-gold" />
                          </a>
                        ) : (
                          a.name
                        )}
                      </p>
                      <p className="mt-1 max-w-[58ch] font-body text-[0.9375rem] leading-[1.65] text-cream/80">{a.does}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
            {/* The way into the long version on the About page */}
            <a
              href="/about#ai"
              className="arrow-link mt-6 inline-flex min-h-11 items-center gap-2 font-sans text-[0.9375rem] font-medium text-gold"
            >
              <span className="ink-link">Read how I use AI at work</span>
              <ArrowRight size={16} aria-hidden />
            </a>
          </Reveal>
        </div>

      </div>
    </section>
  )
}
