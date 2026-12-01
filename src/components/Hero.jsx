import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../lib/gsap.js'
import { person, contact } from '../data/content.js'
import { useMediaQuery } from '../hooks/useLowPower.js'
import Flashlight from './Flashlight.jsx'
import Portrait from './Portrait.jsx'
import Button from './Button.jsx'

function Chars({ text }) {
  return (
    <span className="hx-line" aria-hidden="true">
      {[...text].map((c, i) => (
        <span className="hx-char" key={i}>{c}</span>
      ))}
    </span>
  )
}

// Facts that only appear inside the beam. Positions are % of the hero stage.
const NOTES = [
  { id: 'a', text: '9.86 CGPA — BITS Pilani', cls: 'hx-note--a' },
  { id: 'b', text: 'Wrote the thread pool by hand', cls: 'hx-note--b' },
  { id: 'c', text: 'Lead author — JIIS, 2026', cls: 'hx-note--c' },
  { id: 'd', text: '500+ DSA problems solved', cls: 'hx-note--d' },
  { id: 'e', text: 'Sole developer — production PWA', cls: 'hx-note--e' },
]

/** The composition behind (and inside) the beam. Rendered twice: base and lit. */
function Stage({ lit = false }) {
  return (
    <div className={`hx-stage ${lit ? 'hx-stage--lit' : ''}`}>
      <div className="hx-name hx-name--top"><Chars text={person.first} /></div>
      <figure className="hx-portrait">
        <div className="hx-portrait__frame">
          <Portrait lit={lit} eager />
        </div>
        {!lit && (
          <figcaption className="hx-cap hx-portrait__cap mono">
            <span>Fig. 01</span><span>The engineer — {person.location.split(',')[0]}, 2026</span>
          </figcaption>
        )}
      </figure>
      <div className="hx-name hx-name--bottom"><Chars text={person.last} /></div>
      {lit && NOTES.map((n) => (
        <span key={n.id} className={`hx-note ${n.cls}`}>
          <i className="hx-note__dot" /><i className="hx-note__rule" /><span className="mono">{n.text}</span>
        </span>
      ))}
    </div>
  )
}

export default function Hero() {
  const root = useRef(null)
  const touch = useMediaQuery('(hover: none)')

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MQ.reduce, () => {
        gsap.set('.hero-curtain', { autoAlpha: 0, display: 'none' })
      })

      mm.add(MQ.motion, () => {
        // Opening sequence: curtain → name → portrait mask → captions → copy.
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        tl.fromTo('.hero-curtain__line', { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power3.inOut' })
          .fromTo('.hero-curtain__cap', { yPercent: 110 }, { yPercent: 0, duration: 0.8 }, '<0.15')
          .to('.hero-curtain', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, '+=0.2')
          .from('.hx-char', { yPercent: 118, duration: 1.4, stagger: 0.032 }, '-=0.55')
          .from('.hx-portrait__frame', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' }, '<0.1')
          .from('.hx-portrait__img', { scale: 1.35, duration: 2 }, '<')
          .from('.hx-rule', { scaleX: 0, duration: 1.2, stagger: 0.08, ease: 'power3.inOut' }, '-=1.5')
          .from('.hx-cap', { autoAlpha: 0, y: 14, duration: 1, stagger: 0.07 }, '<0.2')
          .from('.hx-copy > *', { autoAlpha: 0, y: 28, duration: 1.2, stagger: 0.09 }, '<0.1')
          .set('.hero-curtain', { display: 'none' })

        // Scroll: layers drift at different depths as the hero leaves.
        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to('.hx-name--top', { yPercent: -60, ease: 'none', scrollTrigger: st })
        gsap.to('.hx-name--bottom', { xPercent: -12, ease: 'none', scrollTrigger: st })
        gsap.to('.hx-portrait', { yPercent: -14, ease: 'none', scrollTrigger: st })
        gsap.to('.hx-copy', { autoAlpha: 0, y: -60, ease: 'none', scrollTrigger: { ...st, end: '60% top' } })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="hero" id="top" ref={root} aria-label="Introduction">
      <div className="hero-curtain" aria-hidden="true">
        <span className="hero-curtain__mask"><span className="hero-curtain__cap mono">KP — Portfolio, Vol. 01 — 2026</span></span>
        <span className="hero-curtain__line" />
      </div>

      <Flashlight className="hero-light" lit={<Stage lit />} radius={touch ? 150 : 230} dim={0.34} rest={[0.7, 0.42]}>
        <Stage />

        <div className="hero-top wrap">
          <span className="hx-cap mono"><i className="dot dot--live" />{person.status}</span>
          <span className="hx-cap mono hide-sm">{person.role}</span>
          <span className="hx-cap mono hide-sm">{person.location}</span>
          <i className="hx-rule hx-rule--top" />
        </div>

        <div className="hx-copy wrap">
          <h1 className="hx-title">
            <span className="sr-only">{person.name} — </span>
            <span className="serif">Software &amp; AI engineer</span> who builds from first principles.
          </h1>
          <p className="hx-summary">{person.summary}</p>
          <div className="hx-ctas">
            <Button href="#work" arrow="down">See the work</Button>
            <Button href={contact.resume} variant="ghost" external>Résumé</Button>
          </div>
          <p className="hx-hint mono" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></svg>
            {touch ? 'Tap or drag to shine the light' : 'Move your light — there’s more in the dark'}
          </p>
        </div>
      </Flashlight>
    </section>
  )
}
