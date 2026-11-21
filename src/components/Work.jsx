import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap.js'
import { projects } from '../data/content.js'
import { useMediaQuery } from '../hooks/useLowPower.js'
import Button from './Button.jsx'
import Flashlight from './Flashlight.jsx'
import { EditorVisual, SchedulerVisual, EarVisual, ChartVisual } from './visuals/Visuals.jsx'

const byId = Object.fromEntries(projects.map((p) => [p.id, p]))

function CaseHead({ p }) {
  return (
    <header className="case__head">
      <span className="case__no outline" aria-hidden="true">{p.no}</span>
      <div>
        <p className="case__kicker mono rv">{p.kicker}</p>
        <h3 className="case__title rv" id={`case-${p.id}`}>{p.title}</h3>
        <p className="case__sub serif rv">{p.subtitle}</p>
      </div>
    </header>
  )
}

function CaseText({ p }) {
  return (
    <div className="case__text">
      <dl className="case__story">
        <div className="rv"><dt className="mono">The problem</dt><dd>{p.problem}</dd></div>
        <div className="rv"><dt className="mono">What I built</dt><dd>{p.built}</dd></div>
        <div className="rv"><dt className="mono">My part</dt><dd>{p.role}</dd></div>
      </dl>
      <p className="case__stack mono rv">{p.stack.join('  /  ')}</p>
      <div className="case__links rv">
        {p.live && <Button href={p.live} external size="sm">Live product</Button>}
        {p.repo && <Button href={p.repo} external size="sm" variant="ghost">Source</Button>}
        {p.paper && <Button href={p.paper.url} external size="sm" variant="ghost">Read the paper</Button>}
      </div>
    </div>
  )
}

function Frame({ children, caption, tone = '' }) {
  return (
    <figure className={`case__visual ${tone}`}>
      <div className="case__mask">
        <div className="case__inner">{children}</div>
      </div>
      {caption && <figcaption className="case__cap mono"><i className="hx-rule" />{caption}</figcaption>}
    </figure>
  )
}

/* Annotations revealed by the beam over the drowsiness visual (facts from the paper/résumé). */
function EarLit() {
  return (
    <div className="ear-lit">
      <div className="ear-box">
      <EarVisual annotated />
      <span className="ear-note ear-note--a mono"><i />Six landmarks per eye → Eye Aspect Ratio</span>
      <span className="ear-note ear-note--b mono"><i />Below threshold for too long → alert</span>
      <span className="ear-note ear-note--c mono"><i />Raspberry Pi → Flask / Socket.IO over WebSockets</span>
      <span className="ear-note ear-note--d mono"><i />Throttled so long runs never drop alerts</span>
      </div>
    </div>
  )
}

function IplStory({ p }) {
  return (
    <div className="ipl" id="ipl">
      <div className="ipl__pin">
        <div className="ipl__track">
          <div className="ipl__panel ipl__panel--intro">
            <CaseHead p={p} />
            <p className="ipl__lede rv">Three beats, one model. Scroll to follow the signal.</p>
            <p className="case__stack mono rv">{p.stack.join('  /  ')}</p>
            <div className="case__links rv"><Button href={p.repo} external size="sm" variant="ghost">Source</Button></div>
          </div>
          {p.beats.map((b, i) => (
            <div className="ipl__panel ipl__beat" key={b.label}>
              <span className="ipl__step mono">Beat {i + 1} / {p.beats.length}</span>
              <span className={`ipl__fig ${i === 2 ? 'is-result' : ''}`}>{b.figure}</span>
              <h4 className="ipl__label">{b.label}</h4>
              <p className="ipl__text">{b.text}</p>
            </div>
          ))}
          <div className="ipl__panel ipl__panel--chart">
            <ChartVisual />
            <p className="ipl__chart-cap mono"><i className="hx-rule" />79.1% accuracy · 0.88 ROC-AUC · 5-fold CV</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Work() {
  const root = useRef(null)
  const touch = useMediaQuery('(hover: none)')

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MQ.motion, () => {
        // Section title: oversized words slide in from opposite sides.
        gsap.from('.work__title .w', {
          yPercent: 100, duration: 1.3, ease: 'expo.out', stagger: 0.08,
          scrollTrigger: { trigger: '.work__head', start: 'top 80%' },
        })

        gsap.utils.toArray('.case').forEach((c) => {
          // Editorial copy enters line by line.
          gsap.from(c.querySelectorAll('.rv'), {
            autoAlpha: 0, y: 36, duration: 1.1, ease: 'expo.out', stagger: 0.07,
            scrollTrigger: { trigger: c, start: 'top 72%' },
          })
          // Big chapter number drifts against the scroll.
          const no = c.querySelector('.case__no')
          if (no) gsap.fromTo(no, { yPercent: 30 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } })

          // Visual opens like an aperture, contents parallax inside the mask.
          const mask = c.querySelector('.case__mask')
          const inner = c.querySelector('.case__inner')
          if (mask) gsap.fromTo(mask, { clipPath: 'inset(22% 16% 22% 16% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: mask, start: 'top 92%', end: 'top 35%', scrub: 0.6 } })
          if (inner) gsap.fromTo(inner, { yPercent: -6, scale: 1.08 }, { yPercent: 6, scale: 1, ease: 'none', scrollTrigger: { trigger: mask, start: 'top bottom', end: 'bottom top', scrub: true } })
        })
      })

      // IPL: horizontal storytelling, pinned on desktop only.
      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        const track = root.current.querySelector('.ipl__track')
        const pin = root.current.querySelector('.ipl__pin')
        if (!track || !pin) return
        const distance = () => track.scrollWidth - window.innerWidth
        const tl = gsap.timeline({
          scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
        })
        tl.to(track, { x: () => -distance(), ease: 'none' }, 0)
          .fromTo('.v-chart__line', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 0.35 }, 0.62)
          .fromTo('.v-chart__area', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, 0.85)
          .fromTo('.v-chart__end', { autoAlpha: 0, scale: 0.4, transformOrigin: '600px 78px' }, { autoAlpha: 1, scale: 1, duration: 0.1 }, 0.92)
        gsap.utils.toArray('.ipl__beat').forEach((beat) => {
          gsap.from(beat.querySelector('.ipl__fig'), {
            yPercent: 40, autoAlpha: 0, ease: 'expo.out',
            scrollTrigger: { trigger: beat, containerAnimation: tl, start: 'left 75%', end: 'left 35%', scrub: true },
          })
        })
        requestAnimationFrame(() => ScrollTrigger.refresh())
      })

      // Mobile / reduced motion: the chart simply draws when it scrolls in.
      mm.add(`${MQ.motion} and ${MQ.mobile}`, () => {
        gsap.fromTo('.v-chart__line', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.v-chart', start: 'top 80%' } })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  const sf = byId.skillforge
  const js = byId.scheduler
  const dd = byId.drowsiness
  const ipl = byId.ipl

  return (
    <section className="work" id="work" ref={root} aria-labelledby="work-title">
      <header className="work__head wrap">
        <p className="kicker mono"><span>Chapter 01</span><i />Selected work</p>
        <h2 className="work__title" id="work-title">
          <span className="m"><span className="w">Four</span></span>{' '}
          <span className="m"><span className="w outline">stories</span></span><br />
          <span className="m"><span className="w serif">told in code.</span></span>
        </h2>
        <p className="work__intro">Generative AI, low-level concurrency, a published real-time system and a model that learned to read a cricket match. Each one shipped, each one taught me something underneath the framework.</p>
      </header>

      {/* 01 — spread: visual left, story right */}
      <article className="case case--a wrap" aria-labelledby="case-skillforge">
        <CaseHead p={sf} />
        <div className="case__grid">
          <Frame caption="Fig. 02 — Three stages, one session. Scoring by GPT-4o." tone="tone-blue"><EditorVisual /></Frame>
          <CaseText p={sf} />
        </div>
      </article>

      {/* 02 — mirrored spread */}
      <article className="case case--b wrap" aria-labelledby="case-scheduler">
        <CaseHead p={js} />
        <div className="case__grid case__grid--flip">
          <CaseText p={js} />
          <Frame caption="Fig. 03 — Four workers, one queue, zero busy-waiting." tone="tone-ivory"><SchedulerVisual /></Frame>
        </div>
      </article>

      {/* 03 — night band with the flashlight */}
      <article className="case case--c" aria-labelledby="case-drowsiness">
        <div className="wrap"><CaseHead p={dd} /></div>
        <Flashlight className="night" lit={<EarLit />} radius={touch ? 140 : 200} dim={0.6} rest={[0.5, 0.45]}>
          <div className="night__base"><div className="ear-box"><EarVisual /></div></div>
          <p className="night__hint mono" aria-hidden="true">{touch ? 'Drag to inspect the signal' : 'Shine the light on the signal'}</p>
        </Flashlight>
        <div className="wrap"><CaseText p={dd} /></div>
      </article>

      {/* 04 — horizontal data story */}
      <article className="case case--d" aria-labelledby="case-ipl">
        <IplStory p={ipl} />
      </article>
    </section>
  )
}
