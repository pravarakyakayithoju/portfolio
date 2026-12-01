import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../lib/gsap.js'
import { education, person, stats } from '../data/content.js'

const STORY = [
  'I’m a computer science undergraduate in Hyderabad, studying for',
  ['two degrees at once', 'em'],
  '— a B.Tech in AI & ML at CMR and a B.S. in Data Science & AI at BITS Pilani. I care about how software works',
  ['beneath the frameworks,', 'em'],
  'so I write the thread pool by hand, wire the edge device to the server, and ship the AI to live users instead of leaving it in a notebook. I design for',
  ['real-world use,', 'em'],
  'not ideal conditions — offline-first, fail-soft, tested on the phones people actually carry.',
]

function Words() {
  const out = []
  STORY.forEach((chunk, ci) => {
    const [text, kind] = Array.isArray(chunk) ? chunk : [chunk, null]
    text.split(' ').forEach((w, wi) => {
      out.push(<span key={`${ci}-${wi}`} className={`ab-w ${kind ? 'ab-w--em serif' : ''}`}>{w} </span>)
    })
  })
  return out
}

export default function About() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        // Words light up as the paragraph is read.
        gsap.fromTo(
          '.ab-w',
          { opacity: 0.16 },
          { opacity: 1, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: '.ab-story', start: 'top 78%', end: 'bottom 45%', scrub: true } },
        )
        gsap.from('.ab-side > *', { autoAlpha: 0, y: 30, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.ab-side', start: 'top 80%' } })
        gsap.from('.ab-edu li', { autoAlpha: 0, y: 40, duration: 1.1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.ab-edu', start: 'top 82%' } })
        gsap.from('.ab-edu li .ab-edu__rule', { scaleX: 0, transformOrigin: '0 50%', duration: 1.4, ease: 'power3.inOut', stagger: 0.1, scrollTrigger: { trigger: '.ab-edu', start: 'top 82%' } })
        gsap.from('.ab-quote', { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.ab-quote', start: 'top 85%' } })
      })

      // Counters (text only — runs with or without motion preferences, instantly when reduced).
      const reduce = window.matchMedia(MQ.reduce).matches
      gsap.utils.toArray('[data-count]').forEach((el) => {
        const to = parseFloat(el.dataset.count)
        const dec = parseInt(el.dataset.dec || '0', 10)
        const obj = { v: reduce ? to : 0 }
        el.textContent = obj.v.toFixed(dec)
        if (reduce) return
        gsap.to(obj, {
          v: to, duration: 1.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
          onUpdate: () => { el.textContent = obj.v.toFixed(dec) },
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="about" id="about" ref={root} aria-labelledby="about-title">
      <div className="wrap">
        <p className="kicker mono"><span>Chapter 02</span><i />About</p>
        <div className="ab-grid">
          <aside className="ab-side">
            <h2 className="ab-title" id="about-title">The <span className="outline">person</span><br />behind the <span className="serif">commits</span></h2>
            <dl className="ab-facts mono">
              <div><dt>Based in</dt><dd>{person.location}</dd></div>
              <div><dt>Studying</dt><dd>B.Tech + B.S., concurrently</dd></div>
              <div><dt>Looking for</dt><dd>{person.status.replace('Open to ', '')}</dd></div>
            </dl>
          </aside>
          <p className="ab-story"><Words /></p>
        </div>

        <blockquote className="ab-quote">
          <p className="serif">“Always closing the gap between what I’ve built and what I fully understand.”</p>
        </blockquote>

        <div className="ab-stats">
          {stats.map((s) => (
            <div className="ab-stat" key={s.label}>
              <span className="ab-stat__n">
                <span data-count={s.value} data-dec={s.decimals}>{s.value.toFixed(s.decimals)}</span>
                <sup>{s.suffix}</sup>
              </span>
              <span className="ab-stat__l mono">{s.label}</span>
            </div>
          ))}
        </div>

        <ol className="ab-edu" aria-label="Education">
          {education.map((e) => (
            <li key={e.degree}>
              <i className="ab-edu__rule" />
              <span className="ab-edu__when mono">{e.when}</span>
              <span className="ab-edu__deg">{e.degree}</span>
              <span className="ab-edu__school">{e.school}</span>
              <span className="ab-edu__score">{e.score}<small className="mono">{e.unit}</small></span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
