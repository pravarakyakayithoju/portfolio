import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { contact, person } from '../data/content.js'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
]

const ease = [0.16, 1, 0.3, 1]

export default function Nav({ onHire }) {
  const [active, setActive] = useState(null)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  // Hide on scroll down, reveal on scroll up — Framer handles the transition.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(!open && y > prev && y > 500)
  })

  // Track which section is on screen.
  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.documentElement.classList.add('lock')
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('lock')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
        initial={false}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.6, ease }}
      >
        <div className="nav__in wrap">
          <a href="#top" className="nav__logo" aria-label={`${person.name} — back to top`}>
            <span className="nav__mark">KP</span>
            <span className="nav__name">{person.last}</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={`nav__link ${active === l.id ? 'is-active' : ''}`} aria-current={active === l.id ? 'true' : undefined}>
                {active === l.id && (
                  <motion.span layoutId="nav-pill" className="nav__pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />
                )}
                <span className="nav__label">{l.label}</span>
              </a>
            ))}
          </nav>

          <div className="nav__right">
            <motion.button
              type="button"
              className="nav__hire"
              onClick={onHire}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            >
              <i className="dot dot--live" /> Hire me
            </motion.button>
            <button
              type="button"
              className={`nav__burger ${open ? 'is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <i /><i />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mmenu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile">
              {[...LINKS, { id: 'contact', label: 'Contact' }].map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '110%' }}
                  transition={{ duration: 0.7, ease, delay: 0.15 + i * 0.05 }}
                >
                  <span className="mono">0{i + 1}</span>{l.label}
                </motion.a>
              ))}
            </nav>
            <div className="mmenu__foot mono">
              <a href={contact.resume} target="_blank" rel="noopener noreferrer">Résumé ↗</a>
              <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
