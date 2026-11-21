import { useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, useGSAP, MQ } from '../lib/gsap.js'
import { recognition } from '../data/content.js'

export default function Recognition() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.from('.rc-card', { autoAlpha: 0, y: 60, rotate: (i) => (i % 2 ? 1.5 : -1.5), duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.rc-grid', start: 'top 82%' } })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="rc" id="recognition" ref={root} aria-labelledby="rc-title">
      <div className="wrap">
        <div className="rc-head">
          <p className="kicker mono"><span>Chapter 05</span><i />Recognition</p>
          <h2 className="rc-title" id="rc-title">On the <span className="serif">record</span></h2>
        </div>
        <ul className="rc-grid">
          {recognition.map((r) => {
            const Inner = (
              <>
                <span className="rc-card__tag mono">{r.tag}</span>
                <span className="rc-card__title">{r.title}</span>
                <span className="rc-card__detail">{r.detail}</span>
                {r.url && <span className="rc-card__arrow" aria-hidden="true">↗</span>}
              </>
            )
            return (
              <li className="rc-card" key={r.title}>
                {r.url ? (
                  <motion.a href={r.url} target="_blank" rel="noopener noreferrer" className="rc-card__in" whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 320, damping: 24 }}>
                    {Inner}
                  </motion.a>
                ) : (
                  <div className="rc-card__in">{Inner}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
