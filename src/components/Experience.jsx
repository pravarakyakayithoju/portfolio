import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../lib/gsap.js'
import { experience } from '../data/content.js'

const TAG = { sde: 'SDE', data: 'Data', ml: 'ML' }

export default function Experience({ track = 'all' }) {
  // Dim roles that don't match the chosen track — but only if at least one does.
  const anyMatch = experience.some((x) => x.track === track)
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.fromTo('.xp__fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.xp__list', start: 'top 70%', end: 'bottom 60%', scrub: true } })
        gsap.utils.toArray('.xp__item').forEach((item) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 75%' } })
          tl.from(item.querySelector('.xp__node'), { scale: 0, duration: 0.6, ease: 'back.out(3)' })
            .from(item.querySelectorAll('.xp__when, .xp__role, .xp__org'), { autoAlpha: 0, x: -30, duration: 1, ease: 'expo.out', stagger: 0.06 }, '<')
            .from(item.querySelectorAll('.xp__points li'), { autoAlpha: 0, y: 24, duration: 1, ease: 'expo.out', stagger: 0.08 }, '<0.2')
        })
        gsap.from('.xp__title .w', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.xp__title', start: 'top 82%' } })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="xp" id="experience" ref={root} aria-labelledby="xp-title">
      <div className="wrap">
        <p className="kicker mono"><span>Chapter 03</span><i />Experience</p>
        <h2 className="xp__title" id="xp-title">
          <span className="m"><span className="w">Shipped</span></span>{' '}
          <span className="m"><span className="w serif">for real</span></span>{' '}
          <span className="m"><span className="w outline">users</span></span>
        </h2>

        <div className="xp__wrap">
        <span className="xp__track" aria-hidden="true"><span className="xp__fill" /></span>
        <ol className="xp__list">
          {experience.map((x) => (
            <li className={`xp__item ${anyMatch && x.track !== track ? 'is-muted' : ''} ${anyMatch && x.track === track ? 'is-match' : ''}`} key={x.role}>
              <span className="xp__node" aria-hidden="true" />
              <div className="xp__meta">
                <span className="xp__when mono">{x.when}</span>
                <span className="xp__org mono">{x.org} · {x.where}</span>
                <span className="xp__tag mono">{TAG[x.track]}</span>
              </div>
              <div className="xp__body">
                <h3 className="xp__role">{x.role}</h3>
                <ul className="xp__points">
                  {x.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}
