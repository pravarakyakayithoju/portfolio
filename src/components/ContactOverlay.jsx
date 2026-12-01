import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { contact, person } from '../data/content.js'

const ease = [0.16, 1, 0.3, 1]

const LINKS = [
  { label: 'LinkedIn', href: contact.linkedin, note: 'linkedin.com/in/pravarakyakayithoju' },
  { label: 'GitHub', href: contact.github, note: 'github.com/pravarakyakayithoju' },
  { label: 'LeetCode', href: contact.leetcode, note: '500+ problems solved' },
  { label: 'Résumé', href: contact.resume, note: 'PDF' },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.28 } } }
const item = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }

/**
 * Contact dialog. When opened from the collaborate button it grows out of the
 * pill (shared layoutId); from anywhere else it rises in on its own.
 */
export default function ContactOverlay({ open, onClose, morph }) {
  const panel = useRef(null)
  const closeBtn = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const t = setTimeout(() => closeBtn.current?.focus(), 60)

    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      if (e.key !== 'Tab' || !panel.current) return
      // Keep focus inside the dialog.
      const f = panel.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.documentElement.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  const subject = encodeURIComponent('Let’s collaborate')
  const body = encodeURIComponent('Hi Pravarakya,\n\nI’d like to talk about…\n')

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="co" key="co" initial={{ opacity: 1 }} exit={{ opacity: 1, transition: { duration: 0.55 } }}>
          <motion.div
            className="co__backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          />
          <motion.div
            ref={panel}
            className="co__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="co-title"
            {...(morph
              ? { layoutId: 'collab-surface', style: { borderRadius: 28 }, transition: { type: 'spring', stiffness: 170, damping: 24 } }
              : {
                  style: { borderRadius: 28 },
                  initial: { opacity: 0, y: 60, scale: 0.96 },
                  animate: { opacity: 1, y: 0, scale: 1 },
                  exit: { opacity: 0, y: 40, scale: 0.97 },
                  transition: { duration: 0.6, ease },
                })}
          >
            <span className="gbtn__gloss co__gloss" aria-hidden="true" />
            <motion.div className="co__content" variants={container} initial="hidden" animate="show" exit={{ opacity: 0, transition: { duration: 0.15 } }}>
              <motion.div className="co__top" variants={item}>
                <span className="mono co__kicker"><i className="dot dot--live" />{person.status}</span>
                <motion.button
                  ref={closeBtn}
                  type="button"
                  className="co__close"
                  onClick={onClose}
                  aria-label="Close contact dialog"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 5l14 14M19 5L5 19" /></svg>
                </motion.button>
              </motion.div>

              <motion.h2 id="co-title" className="co__title" variants={item}>
                Let’s build <span className="serif">something real.</span>
              </motion.h2>

              <motion.div className="co__email" variants={item}>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <motion.button type="button" className="co__copy mono" onClick={copy} whileTap={{ scale: 0.94 }}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={copied ? 'y' : 'n'} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.2 }}>
                      {copied ? 'Copied ✓' : 'Copy'}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>
              </motion.div>

              <motion.ul className="co__links" variants={item}>
                {LINKS.map((l) => (
                  <li key={l.label}>
                    <motion.a href={l.href} target="_blank" rel="noopener noreferrer" whileHover="hover" initial="rest" animate="rest">
                      <span className="co__link-label">{l.label}</span>
                      <span className="co__link-note mono">{l.note}</span>
                      <motion.span className="co__link-arrow" variants={{ rest: { x: 0, y: 0 }, hover: { x: 4, y: -4 } }} aria-hidden="true">↗</motion.span>
                    </motion.a>
                  </li>
                ))}
              </motion.ul>

              <motion.div className="co__cta" variants={item}>
                <motion.a
                  className="co__start"
                  href={`mailto:${contact.email}?subject=${subject}&body=${body}`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                >
                  Start a project <span aria-hidden="true">→</span>
                </motion.a>
                <span className="mono co__foot">{person.location} · IST (UTC+5:30)</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
