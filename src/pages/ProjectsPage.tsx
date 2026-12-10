import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import Work from '../components/site/Work'
import Projects from '../components/site/Projects'
import Agents from '../components/site/Agents'
import Practice from '../components/site/Practice'

// What is on this page, in order (used for the contents list at the top)
const contents = [
  { id: 'work', label: 'Case studies' },
  { id: 'projects', label: 'Built and run' },
  { id: 'agents', label: 'Agents' },
  { id: 'practice', label: 'Brick by Brick' },
]

// Every project on one page: three case studies from work, the six things I
// built and run, the agents behind them, earlier projects, and my practice.
export default function ProjectsPage() {
  // This page has its own browser-tab title and search description
  useEffect(() => {
    document.title = 'Projects by Aamir Ali | Dashboards, AI agents and live services'
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        'Everything Aamir Ali has built: an onboarding reporting system, a merchant review AI agent, Ask AI Receptionist, Recovery House Finder and more, with screenshots.'
      )
  }, [])

  return (
    <>
      {/* ── Opening: title, one-paragraph promise, contents ── */}
      <header className="bg-ink text-cream">
        <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-28 sm:px-6 md:pb-20 md:pt-36 lg:px-10">
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-2 font-sans text-[0.8125rem] tracking-[0.04em] text-cream-dim hover:text-cream"
          >
            <ArrowLeft size={15} aria-hidden />
            <span className="ink-link">Back to the homepage</span>
          </a>
          <h1 className="mt-4 font-display text-[clamp(3rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.02em] text-gold">
            Everything I have built
          </h1>
          <span aria-hidden className="mt-7 block h-px w-16 bg-gold" />
          <p className="mt-7 max-w-[52ch] font-body text-[clamp(1.125rem,1.9vw,1.375rem)] leading-[1.55] text-cream">
            Some of these run inside my day job and some are businesses of my own. Each one has a screenshot and a
            plain account of what it does and what I built.
          </p>
          <nav aria-label="On this page" className="mt-10 border-t border-cream/15 pt-6">
            <ol className="flex flex-wrap gap-x-8 gap-y-1 font-sans text-[0.9375rem]">
              {contents.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="inline-flex min-h-11 items-center gap-3 text-cream-dim hover:text-cream">
                    <span className="tnum w-5 shrink-0 text-[0.75rem] text-gold">{String(i + 1).padStart(2, '0')}</span>
                    <span className="ink-link">{c.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      <Work />
      <Projects />
      <Agents />
      <Practice />
    </>
  )
}
