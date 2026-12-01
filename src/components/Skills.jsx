import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../lib/gsap.js'
import { skills } from '../data/content.js'

export default function Skills({ track = 'all' }) {
  // Put the groups that matter for the chosen role first.
  const ordered = track === 'all' ? skills : [...skills].sort((a, b) => Number(b.tracks.includes(track)) - Number(a.tracks.includes(track)))
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.utils.toArray('.sk-row').forEach((row) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 85%' } })
          tl.from(row.querySelector('.sk-row__rule'), { scaleX: 0, transformOrigin: '0 50%', duration: 1.2, ease: 'power3.inOut' })
            .from(row.querySelectorAll('.sk-row__no, .sk-row__group, .sk-row__note'), { autoAlpha: 0, y: 26, duration: 1, ease: 'expo.out', stagger: 0.06 }, '<0.2')
            .from(row.querySelectorAll('.sk-row__items li'), { autoAlpha: 0, y: 14, duration: 0.7, ease: 'power3.out', stagger: 0.025 }, '<0.1')
        })
        gsap.from('.sk__title .w', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.sk__title', start: 'top 82%' } })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="sk" id="skills" ref={root} aria-labelledby="sk-title">
      <div className="wrap">
        <p className="kicker mono"><span>Chapter 04</span><i />Skills</p>
        <h2 className="sk__title" id="sk-title">
          <span className="m"><span className="w">The</span></span>{' '}
          <span className="m"><span className="w outline">toolkit,</span></span><br />
          <span className="m"><span className="w serif">indexed by purpose</span></span>
        </h2>

        <div className="sk-index" role="list">
          {ordered.map((s, i) => (
            <div className={`sk-row ${track !== 'all' && !s.tracks.includes(track) ? 'is-muted' : ''}`} role="listitem" key={s.group}>
              <i className="sk-row__rule" aria-hidden="true" />
              <span className="sk-row__no mono">{String(i + 1).padStart(2, '0')}</span>
              <div className="sk-row__head">
                <h3 className="sk-row__group">{s.group}{track !== 'all' && s.tracks.includes(track) && <em className="sk-row__rel mono">Relevant</em>}</h3>
                <p className="sk-row__note serif">{s.note}</p>
              </div>
              <ul className="sk-row__items">
                {s.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
              <span className="sk-row__seen mono"><span>Seen in</span>{s.seen}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
