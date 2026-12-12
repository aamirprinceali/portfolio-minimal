import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, X, ArrowDownToLine, ChevronDown } from 'lucide-react'
import { links } from '../../data/content'

type Item = { label: string; href: string }
type Entry = { label: string; id?: string; href: string; items?: Item[] }

const linkClass = 'font-sans text-[0.8125rem] font-medium tracking-[0.02em] transition-colors'

// One top-level item that opens a small menu. Opens on mouse hover, on click
// or tap, and with the keyboard; closes on Escape, on leaving, or when focus
// moves away.
function Dropdown({ entry, active }: { entry: Entry; active: boolean }) {
  const [open, setOpen] = useState(false)
  const hovering = useRef(false)
  const box = useRef<HTMLLIElement>(null)

  return (
    <li
      ref={box}
      className="relative"
      onPointerEnter={e => {
        if (e.pointerType !== 'mouse') return
        hovering.current = true
        setOpen(true)
      }}
      onPointerLeave={e => {
        if (e.pointerType !== 'mouse') return
        hovering.current = false
        setOpen(false)
      }}
      onBlur={e => !box.current?.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={e => e.key === 'Escape' && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        // With a mouse the menu is already open from hover, so a click keeps it open
        onClick={() => setOpen(o => hovering.current || !o)}
        className={`inline-flex min-h-11 cursor-pointer items-center gap-1 ${linkClass} ${
          active || open ? 'text-gold' : 'text-cream/75 hover:text-cream'
        }`}
      >
        {entry.label}
        <ChevronDown size={14} aria-hidden className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <ul
        data-open={open}
        className="menu-panel absolute left-[-1rem] top-full min-w-[15rem] rounded-[12px] border border-cream/10 bg-ink-2 p-2 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)]"
      >
        {entry.items!.map(it => (
          <li key={it.href}>
            <a
              href={it.href}
              onClick={() => setOpen(false)}
              className="block rounded-[8px] px-3 py-2.5 font-sans text-[0.875rem] text-cream/85 transition-colors duration-150 hover:bg-cream/[0.06] hover:text-gold"
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </li>
  )
}

// Top navigation. Transparent over the dark hero, then a solid ink bar once
// you scroll. Four items: About and Projects open small menus, Experience and
// Contact jump straight there. On phones it collapses into one full menu
// (closes on link click or Escape).
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  // Homepage sections are #id on the homepage and /#id from the other pages
  const path = useLocation().pathname
  const home = path === '/'
  const to = (id: string) => (home ? `#${id}` : `/#${id}`)

  const entries: Entry[] = [
    {
      label: 'About',
      id: 'about',
      href: '/about',
      items: [
        { label: 'The short version', href: to('about') },
        { label: 'How I use AI', href: to('ai') },
        { label: 'The full story', href: '/about' },
        { label: 'Skills, explained', href: '/about#skills' },
        { label: 'Systems I use', href: '/about#systems' },
        { label: 'Working with me', href: '/about#leading' },
      ],
    },
    { label: 'Experience', id: 'experience', href: to('experience') },
    {
      label: 'Projects',
      id: 'projects',
      href: '/projects',
      items: [
        { label: 'Top three', href: to('projects') },
        { label: 'All projects', href: '/projects' },
        { label: 'Agents and automations', href: '/projects#agents' },
      ],
    },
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
    ;['about', 'ai', 'fit', 'experience', 'projects', 'contact'].forEach(id => {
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
          {entries.map(e =>
            e.items ? (
              <Dropdown key={e.label} entry={e} active={isActive(e)} />
            ) : (
              <li key={e.label}>
                <a
                  href={e.href}
                  aria-current={isActive(e) ? 'true' : undefined}
                  className={`inline-flex min-h-11 items-center ${linkClass} ${isActive(e) ? 'text-gold' : 'text-cream/75 hover:text-cream'}`}
                >
                  <span className="ink-link">{e.label}</span>
                </a>
              </li>
            )
          )}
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

      {/* Phone menu: every link, grouped under its heading */}
      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-cream/10 bg-ink px-4 pb-8 pt-2 sm:px-6 md:hidden">
          <ul>
            {entries.map(e => (
              <li key={e.label} className="border-b border-cream/10 py-2">
                <a href={e.href} onClick={() => setOpen(false)} className="block py-2 font-display text-2xl font-semibold text-cream">
                  {e.label}
                </a>
                {e.items && (
                  <ul className="pb-2">
                    {e.items.map(it => (
                      <li key={it.href}>
                        <a href={it.href} onClick={() => setOpen(false)} className="block py-2.5 pl-4 font-sans text-[0.9375rem] text-cream-dim">
                          {it.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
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
