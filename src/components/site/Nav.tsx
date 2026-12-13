import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, X, ArrowDownToLine } from 'lucide-react'
import { links } from '../../data/content'

type Entry = { label: string; id?: string; href: string }

const linkClass = 'font-sans text-[0.8125rem] font-medium tracking-[0.02em] transition-colors'

// Top navigation. Transparent over the dark hero, then a solid ink bar once
// you scroll. Four plain links: About and Projects open their pages,
// Experience and Contact jump to that part of the homepage. On phones it
// collapses into one full menu (closes on link click or Escape).
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  // Homepage sections are #id on the homepage and /#id from the other pages
  const path = useLocation().pathname
  const home = path === '/'
  const to = (id: string) => (home ? `#${id}` : `/#${id}`)

  const entries: Entry[] = [
    { label: 'About', id: 'about', href: '/about' },
    { label: 'Experience', id: 'experience', href: to('experience') },
    { label: 'Projects', id: 'projects', href: '/projects' },
    { label: 'Contact', id: 'contact', href: to('contact') },
  ]

  // Gold when you are in that section of the homepage, or on that page
  const isActive = (e: Entry) => (home ? active === e.id : path === e.href)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Which homepage section is on screen right now
  useEffect(() => {
    const obs = new IntersectionObserver(
      found => found.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ;['about', 'experience', 'projects', 'contact'].forEach(id => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <nav
      aria-label="Main"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        solid ? 'border-b border-cream/10 bg-ink/95 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <a href={home ? '#top' : '/'} className="font-display text-xl font-semibold tracking-[0.01em] text-gold">
          Aamir Ali
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 md:flex">
          {entries.map(e => (
            <li key={e.label}>
              <a
                href={e.href}
                aria-current={isActive(e) ? 'true' : undefined}
                className={`inline-flex min-h-11 items-center ${linkClass} ${isActive(e) ? 'text-gold' : 'text-cream/75 hover:text-cream'}`}
              >
                <span className="ink-link">{e.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={links.resume}
            download=""
            className="btn hidden min-h-10 items-center gap-2 rounded-full border border-gold/50 px-4 font-sans text-[0.8125rem] font-medium text-gold transition-[background-color,color,transform] duration-200 ease-[var(--ease-out-expo)] hover:bg-gold hover:text-ink active:scale-[0.97] sm:inline-flex"
          >
            <ArrowDownToLine size={15} aria-hidden />
            Résumé
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-cream transition-transform duration-150 ease-[var(--ease-out-expo)] active:scale-[0.94] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(o => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Phone menu: the same four links, large */}
      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-cream/10 bg-ink px-4 pb-8 pt-2 sm:px-6 md:hidden">
          <ul>
            {entries.map(e => (
              <li key={e.label} className="border-b border-cream/10 py-2">
                <a href={e.href} onClick={() => setOpen(false)} className="block py-2 font-display text-2xl font-semibold text-cream">
                  {e.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={links.resume}
            download=""
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold font-sans font-medium text-ink"
          >
            <ArrowDownToLine size={16} aria-hidden />
            Download résumé (PDF)
          </a>
        </div>
      )}
    </nav>
  )
}
