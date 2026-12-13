import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowDownToLine, ArrowRight } from 'lucide-react'
import { hero, links } from '../../data/content'
import { icons } from './icons'
import { Button, Magnetic, easeOut } from './primitives'

// Each line of the intro rises into place, one after the other
const rise = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
}

// The opening screen: name, title, one sentence on what Aamir does, current
// roles, two actions (see the work / get the résumé), and a portrait.
// No statistics on this screen.
// This is the one staged moment on the page: the name slides up from behind
// a line, the text follows in order, and the portrait is uncovered once.
export default function Hero() {
  // A soft gold glow trails the mouse over the dark background. The spring
  // gives it a little weight so it drifts instead of sticking to the cursor.
  // Mouse only: phones and reduced-motion users get the plain background.
  const x = useSpring(useMotionValue(-600), { stiffness: 90, damping: 20 })
  const y = useSpring(useMotionValue(-600), { stiffness: 90, damping: 20 })

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden bg-ink text-cream"
      onPointerMove={e => {
        if (e.pointerType !== 'mouse') return
        const box = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - box.left)
        y.set(e.clientY - box.top)
      }}
    >
      <motion.div
        aria-hidden
        style={{ x, y }}
        className="glow pointer-events-none absolute left-[-22rem] top-[-22rem] h-[44rem] w-[44rem] rounded-full"
      />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-4 pb-20 pt-28 sm:px-6 md:grid-cols-12 md:gap-10 md:pb-28 md:pt-36 lg:px-10">
        {/* Left: name, title, statement, roles, actions */}
        <motion.div
          className="md:col-span-7"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } }}
        >
          <motion.p variants={rise} className="font-sans text-[0.8125rem] tracking-[0.04em] text-cream-dim">
            {hero.location}
          </motion.p>

          {/* The name is clipped by its own line and slides up into view */}
          <h1 className="mt-5 overflow-hidden pb-[0.08em] font-display text-[clamp(3.75rem,10vw,7rem)] font-semibold leading-[0.9] tracking-[-0.02em] text-gold">
            <motion.span
              className="block"
              variants={{
                hidden: { y: '105%' },
                show: { y: 0, transition: { duration: 0.9, ease: easeOut } },
              }}
            >
              Aamir Ali
            </motion.span>
          </h1>

          <motion.p
            variants={rise}
            className="mt-4 font-display text-[clamp(1.5rem,3vw,2.125rem)] font-medium italic leading-tight text-cream"
          >
            {hero.title}
          </motion.p>

          {/* Short gold rule between the title and the statement */}
          <motion.span
            aria-hidden
            className="mt-7 block h-px w-16 origin-left bg-gold"
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 0.8, ease: easeOut } },
            }}
          />

          <motion.p
            variants={rise}
            className="mt-7 max-w-[40ch] font-body text-[clamp(1.125rem,1.9vw,1.375rem)] leading-[1.55] text-cream"
          >
            {hero.lead}
          </motion.p>
          {/* Current roles, each with a small gold icon */}
          <motion.ul variants={rise} className="mt-6 space-y-1.5 font-sans text-[0.9375rem] text-cream-dim">
            {hero.roles.map(r => {
              const Icon = icons[r.icon]
              return (
                <li key={r.text} className="flex items-center gap-2.5">
                  <Icon size={15} strokeWidth={1.5} aria-hidden className="shrink-0 text-gold" />
                  {r.text}
                </li>
              )
            })}
          </motion.ul>

          <motion.div variants={rise} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {/* The main button leans a little toward the mouse */}
            <Magnetic>
              <Button href="#projects" className="flex-1">
                View selected work
                <ArrowRight size={17} aria-hidden />
              </Button>
            </Magnetic>
            <Button href={links.resume} variant="outline-dark" download>
              <ArrowDownToLine size={17} aria-hidden />
              Download résumé
            </Button>
          </motion.div>
        </motion.div>

        {/* Right: portrait in color, with a thin gold frame set just behind it */}
        <figure className="md:col-span-5 md:pl-6">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[20rem] md:ml-auto md:mr-3">
            <motion.div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[12px] border border-gold/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9, ease: easeOut }}
            />
            <motion.div
              className="relative h-full w-full overflow-hidden rounded-[12px]"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.1, delay: 0.25, ease: easeOut }}
            >
              <motion.img
                src="/images/aamir-headshot.jpg"
                alt="Portrait of Aamir Ali"
                width={1000}
                height={1000}
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_20%]"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, delay: 0.25, ease: easeOut }}
              />
              <div aria-hidden className="absolute inset-0 rounded-[12px] ring-1 ring-inset ring-cream/10" />
            </motion.div>
          </div>
        </figure>
      </div>
    </section>
  )
}
