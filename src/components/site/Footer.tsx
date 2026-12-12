import { useLocation } from 'react-router-dom'
import { ArrowDownToLine } from 'lucide-react'
import { hero, links } from '../../data/content'

// Footer: who this is and how to reach him on the left, then three columns of
// links (this site, the About page, elsewhere on the web), and a closing line.
export default function Footer() {
  // Homepage sections are #id on the homepage and /#id from the other pages
  const prefix = useLocation().pathname === '/' ? '' : '/'
  const columns = [
    {
      head: 'This site',
      items: [
        { label: 'Home', href: '/' },
        { label: 'AI work', href: `${prefix}#ai` },
        { label: 'Role fit', href: `${prefix}#fit` },
        { label: 'Experience', href: `${prefix}#experience` },
        { label: 'All projects', href: '/projects' },
        { label: 'Contact', href: `${prefix}#contact` },
      ],
    },
    {
      head: 'About me',
      items: [
        { label: 'The full story', href: '/about' },
        { label: 'Experience in depth', href: '/about#roles' },
        { label: 'How I use AI', href: '/about#ai' },
        { label: 'Skills and systems', href: '/about#skills' },
        { label: 'Working with me', href: '/about#leading' },
      ],
    },
    {
      head: 'Elsewhere',
      items: [
        { label: 'LinkedIn', href: links.linkedin, out: true },
        { label: 'GitHub', href: links.github, out: true },
        { label: 'Brick by Brick Ops', href: links.practice, out: true },
        { label: 'Ask AI Receptionist', href: links.receptionist, out: true },
      ],
    },
  ]

  return (
    <footer className="border-t border-cream/10 bg-ink text-cream-dim">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 md:py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          {/* Name, title and direct contact */}
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-semibold text-gold">Aamir Ali</p>
            <p className="mt-2 font-display text-lg italic text-cream">{hero.title}</p>
            <ul className="mt-5 space-y-1.5 font-sans text-[0.9375rem]">
              <li>
                <a href={`mailto:${links.email}`} className="ink-link text-cream hover:text-gold">
                  {links.email}
                </a>
              </li>
              <li>
                <a href={links.phoneHref} className="ink-link text-cream hover:text-gold">
                  {links.phone}
                </a>
              </li>
              <li>{hero.location}</li>
            </ul>
            <a
              href={links.resume}
              download=""
              className="btn mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/50 px-5 font-sans text-[0.875rem] font-medium text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              <ArrowDownToLine size={16} aria-hidden />
              Download résumé
            </a>
          </div>

          {/* Link columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:col-span-7">
            {columns.map(col => (
              <div key={col.head}>
                <p className="label text-cream/60">{col.head}</p>
                <ul className="mt-4 space-y-1 font-sans text-[0.9375rem]">
                  {col.items.map(it => (
                    <li key={it.label}>
                      <a
                        href={it.href}
                        {...('out' in it ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="inline-flex min-h-9 items-center hover:text-cream"
                      >
                        <span className="ink-link">{it.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className="mt-12 border-t border-cream/10 pt-6 font-sans text-[0.8125rem]">
          © {new Date().getFullYear()} Aamir Ali. Designed and built by me.
        </p>
      </div>
    </footer>
  )
}
