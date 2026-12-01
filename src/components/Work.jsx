import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap.js'
import { dataFeature, moreWork, projects, tracks } from '../data/content.js'
import { useMediaQuery } from '../hooks/useLowPower.js'
import Button from './Button.jsx'
import Flashlight from './Flashlight.jsx'
import { EditorVisual, SchedulerVisual, EarVisual, ChartVisual } from './visuals/Visuals.jsx'

const ALL = [...projects, dataFeature, ...moreWork]
const byId = Object.fromEntries(ALL.map((p) => [p.id, p]))
const trackById = Object.fromEntries(tracks.map((t) => [t.id, t]))

// Projects told as full case studies, in the order they appear in their group.
const FLAGSHIPS = { sde: ['skillforge', 'scheduler', 'drowsiness'], ml: ['ipl'], data: ['ecommerce'] }
const FLAGSHIP_IDS = new Set(Object.values(FLAGSHIPS).flat())

/** What a group shows: its own flagships, then its shorter entries
 *  (plus, when filtered, work that primarily lives in another group). */
export function groupContents(groupId, filtered) {
  const flagships = FLAGSHIPS[groupId].map((id) => byId[id])
  const compact = ALL.filter(
    (p) => (p.track === groupId && !FLAGSHIP_IDS.has(p.id)) || (filtered && p.also?.includes(groupId)),
  )
  return { flagships, compact }
}

export function countFor(trackId) {
  if (trackId === 'all') return ALL.length
  const { flagships, compact } = groupContents(trackId, true)
  return flagships.length + compact.length
}

const pad = (n) => String(n).padStart(2, '0')

/* ------------------------------------------------------------------ pieces */

function CaseHead({ p, no }) {
  return (
    <header className="case__head">
      <span className="case__no outline" aria-hidden="true">{no}</span>
      <div>
        <p className="case__kicker mono rv">{p.kicker}</p>
        <h3 className="case__title rv" id={`case-${p.id}`}>{p.title}</h3>
        <p className="case__sub serif rv">{p.subtitle}</p>
      </div>
    </header>
  )
}

function CaseText({ p, rows }) {
  const story = rows || [
    ['The problem', p.problem],
    ['What I built', p.built],
    ['My part', p.role],
  ]
  return (
    <div className="case__text">
      <dl className="case__story">
        {story.map(([dt, dd]) => (
          <div className="rv" key={dt}><dt className="mono">{dt}</dt><dd>{dd}</dd></div>
        ))}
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

/* ------------------------------------------------------------------ flagship case studies */

function SkillForgeCase({ no }) {
  const p = byId.skillforge
  return (
    <article className="case case--a wrap" aria-labelledby="case-skillforge">
      <CaseHead p={p} no={no} />
      <div className="case__grid">
        <Frame caption="Fig. — Three stages, one session. Scoring by GPT-4o." tone="tone-blue"><EditorVisual /></Frame>
        <CaseText p={p} />
      </div>
    </article>
  )
}

function SchedulerCase({ no }) {
  const p = byId.scheduler
  return (
    <article className="case case--b wrap" aria-labelledby="case-scheduler">
      <CaseHead p={p} no={no} />
      <div className="case__grid case__grid--flip">
        <CaseText p={p} />
        <Frame caption="Fig. — Worker threads, one queue, no busy-waiting." tone="tone-ivory"><SchedulerVisual /></Frame>
      </div>
    </article>
  )
}

function DrowsinessCase({ no }) {
  const p = byId.drowsiness
  const touch = useMediaQuery('(hover: none)')
  return (
    <article className="case case--c" aria-labelledby="case-drowsiness">
      <div className="wrap"><CaseHead p={p} no={no} /></div>
      <Flashlight className="night" lit={<EarLit />} radius={touch ? 140 : 200} dim={0.6} rest={[0.5, 0.45]}>
        <div className="night__base"><div className="ear-box"><EarVisual /></div></div>
        <p className="night__hint mono" aria-hidden="true">{touch ? 'Drag to inspect the signal' : 'Shine the light on the signal'}</p>
      </Flashlight>
      <div className="wrap"><CaseText p={p} /></div>
    </article>
  )
}

function IplCase({ no }) {
  const p = byId.ipl
  return (
    <article className="case case--d" aria-labelledby="case-ipl">
      <div className="ipl">
        <div className="ipl__pin">
          <div className="ipl__track">
            <div className="ipl__panel ipl__panel--intro">
              <CaseHead p={p} no={no} />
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
              <p className="ipl__chart-cap mono"><i className="hx-rule" />79.1% accuracy · 0.875 ROC-AUC · 5-fold CV</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function EcommerceCase({ no }) {
  const p = dataFeature
  return (
    <article className="case case--e wrap" aria-labelledby="case-ecommerce">
      <CaseHead p={p} no={no} />
      <div className="case__grid">
        <figure className="case__visual shot">
          <div className="case__mask shot__mask">
            <div className="case__inner shot__inner">
              <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" width="962" height="538" />
            </div>
          </div>
          <ul className="shot__notes" aria-label="Key findings">
            {p.notes.map((n, i) => (
              <li key={n} className={`shot__note shot__note--${i + 1} mono`}><i />{n}</li>
            ))}
          </ul>
          <figcaption className="case__cap mono"><i className="hx-rule" />Fig. — Page 2 of the Power BI dashboard: customers and delivery.</figcaption>
        </figure>
        <CaseText p={p} rows={[['The problem', p.problem], ['What I built', p.built], ['What it showed', p.findings]]} />
      </div>
    </article>
  )
}

const FLAGSHIP_VIEW = { skillforge: SkillForgeCase, scheduler: SchedulerCase, drowsiness: DrowsinessCase, ipl: IplCase, ecommerce: EcommerceCase }

/* ------------------------------------------------------------------ shorter entries */

function Dossier({ p, no, groupId }) {
  const borrowed = p.track !== groupId
  const tags = borrowed ? [`From ${trackById[p.track].short}`] : (p.also || []).map((t) => `Also ${trackById[t].short}`)
  return (
    <article className={`dossier ${p.image ? 'dossier--img' : ''}`} aria-labelledby={`d-${groupId}-${p.id}`}>
      <i className="dossier__rule" aria-hidden="true" />
      <div className="dossier__fig">
        <span className="dossier__n">{p.figure}</span>
        <span className="dossier__fl mono">{p.figureLabel}</span>
      </div>
      <div className="dossier__body">
        <p className="dossier__kicker mono">
          <span>{no}</span>{p.kicker}
          {tags.map((t) => <em key={t} className="dossier__tag">{t}</em>)}
        </p>
        <h4 className="dossier__title" id={`d-${groupId}-${p.id}`}>{p.title}</h4>
        <p className="dossier__sum">{p.summary}</p>
        <p className="dossier__stack mono">{(p.stack || []).join('  /  ')}</p>
        <div className="dossier__links">
          {p.live && <Button href={p.live} external size="sm">Live</Button>}
          {p.repo && <Button href={p.repo} external size="sm" variant="ghost">Source</Button>}
        </div>
      </div>
      {p.image && (
        <figure className="dossier__img">
          <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" />
        </figure>
      )}
    </article>
  )
}

/* ------------------------------------------------------------------ groups */

function TrackGroup({ groupId, index, filtered }) {
  const t = trackById[groupId]
  const { flagships, compact } = groupContents(groupId, filtered)
  let n = 0
  return (
    <section className={`tgroup tgroup--${groupId}`} aria-labelledby={`tg-${groupId}`}>
      <header className="tgroup__head wrap">
        <span className="tgroup__idx outline" aria-hidden="true">{filtered ? t.short : String.fromCharCode(65 + index)}</span>
        <div className="tgroup__meta">
          <p className="mono tgroup__count">{flagships.length + compact.length} projects</p>
          <h3 className="tgroup__title" id={`tg-${groupId}`}>{t.label}</h3>
          <p className="tgroup__blurb serif">{t.blurb}</p>
        </div>
      </header>

      {flagships.map((p) => {
        const View = FLAGSHIP_VIEW[p.id]
        return <View key={p.id} no={pad(++n)} />
      })}

      {compact.length > 0 && (
        <div className="dossiers wrap">
          <p className="dossiers__label mono">More {t.short} work</p>
          {compact.map((p) => <Dossier key={p.id} p={p} no={pad(++n)} groupId={groupId} />)}
        </div>
      )}
    </section>
  )
}

function Groups({ track }) {
  const root = useRef(null)
  const ids = track === 'all' ? tracks.map((t) => t.id) : [track]

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MQ.motion, () => {
        gsap.utils.toArray('.tgroup__head').forEach((h) => {
          gsap.from(h.querySelectorAll('.tgroup__idx, .tgroup__meta > *'), {
            autoAlpha: 0, y: 50, duration: 1.2, ease: 'expo.out', stagger: 0.07,
            scrollTrigger: { trigger: h, start: 'top 80%' },
          })
        })

        gsap.utils.toArray('.case').forEach((c) => {
          gsap.from(c.querySelectorAll('.rv'), {
            autoAlpha: 0, y: 36, duration: 1.1, ease: 'expo.out', stagger: 0.07,
            scrollTrigger: { trigger: c, start: 'top 72%' },
          })
          const no = c.querySelector('.case__no')
          if (no) gsap.fromTo(no, { yPercent: 30 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } })
          const mask = c.querySelector('.case__mask')
          const inner = c.querySelector('.case__inner')
          if (mask) gsap.fromTo(mask, { clipPath: 'inset(22% 16% 22% 16% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: mask, start: 'top 92%', end: 'top 35%', scrub: 0.6 } })
          if (inner) gsap.fromTo(inner, { yPercent: -6, scale: 1.08 }, { yPercent: 6, scale: 1, ease: 'none', scrollTrigger: { trigger: mask, start: 'top bottom', end: 'bottom top', scrub: true } })
        })

        // Findings pinned onto the dashboard screenshot appear one by one.
        gsap.from('.shot__note', { autoAlpha: 0, x: -24, duration: 0.9, ease: 'expo.out', stagger: 0.15, scrollTrigger: { trigger: '.shot', start: 'top 60%' } })

        // Shorter entries: rule draws, figure counts up visually, copy follows.
        gsap.utils.toArray('.dossier').forEach((d) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: d, start: 'top 82%' } })
          tl.from(d.querySelector('.dossier__rule'), { scaleX: 0, transformOrigin: '0 50%', duration: 1.1, ease: 'power3.inOut' })
            .from(d.querySelector('.dossier__n'), { yPercent: 70, autoAlpha: 0, duration: 1.1, ease: 'expo.out' }, '<0.15')
            .from(d.querySelectorAll('.dossier__fl, .dossier__body > *'), { autoAlpha: 0, y: 22, duration: 0.9, ease: 'expo.out', stagger: 0.05 }, '<0.1')
          const img = d.querySelector('.dossier__img')
          if (img) tl.from(img, { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.2, ease: 'expo.inOut' }, '<')
        })
      })

      // IPL: horizontal storytelling, pinned on desktop only.
      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        const track_ = root.current.querySelector('.ipl__track')
        const pin = root.current.querySelector('.ipl__pin')
        if (!track_ || !pin) return
        const distance = () => track_.scrollWidth - window.innerWidth
        const tl = gsap.timeline({
          scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
        })
        tl.to(track_, { x: () => -distance(), ease: 'none' }, 0)
          .fromTo('.v-chart__line', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 0.35 }, 0.62)
          .fromTo('.v-chart__area', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, 0.85)
          .fromTo('.v-chart__end', { autoAlpha: 0, scale: 0.4, transformOrigin: '600px 78px' }, { autoAlpha: 1, scale: 1, duration: 0.1 }, 0.92)
        gsap.utils.toArray('.ipl__beat').forEach((beat) => {
          gsap.from(beat.querySelector('.ipl__fig'), {
            yPercent: 40, autoAlpha: 0, ease: 'expo.out',
            scrollTrigger: { trigger: beat, containerAnimation: tl, start: 'left 75%', end: 'left 35%', scrub: true },
          })
        })
      })

      mm.add(`${MQ.motion} and ${MQ.mobile}`, () => {
        if (!root.current.querySelector('.v-chart')) return
        gsap.fromTo('.v-chart__line', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.v-chart', start: 'top 80%' } })
      })

      // The page below just changed height — let every trigger re-measure.
      requestAnimationFrame(() => ScrollTrigger.refresh())
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      {ids.map((id, i) => <TrackGroup key={id} groupId={id} index={i} filtered={track !== 'all'} />)}
    </div>
  )
}

/* ------------------------------------------------------------------ switcher */

function TrackSwitcher({ track, onChange }) {
  const [copied, setCopied] = useState(false)
  const options = [{ id: 'all', short: 'All work' }, ...tracks]

  const onKey = (e) => {
    const i = options.findIndex((o) => o.id === track)
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      const next = options[(i + (e.key === 'ArrowRight' ? 1 : options.length - 1)) % options.length]
      onChange(next.id)
      requestAnimationFrame(() => document.getElementById(`tab-${next.id}`)?.focus())
    }
  }

  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}${track === 'all' ? '' : `?for=${track}`}#work`
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch { /* clipboard unavailable — ignore */ }
  }

  return (
    <>
      <div className="tswitch-meta wrap">
        <span className="tswitch__lead mono">Hiring for a specific role? Filter the work — each view has its own link.</span>
        <motion.button type="button" className="tswitch__copy mono" onClick={copyLink} whileTap={{ scale: 0.95 }}>
          {copied ? 'Link copied ✓' : 'Copy link to this view'}
        </motion.button>
      </div>
      <div className="tswitch-bar">
        <div className="tswitch__tabs" role="tablist" aria-label="Show work for a role" onKeyDown={onKey}>
          {options.map((o) => {
            const on = o.id === track
            return (
              <button
                key={o.id}
                id={`tab-${o.id}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="work-groups"
                tabIndex={on ? 0 : -1}
                className={`tswitch__tab ${on ? 'is-on' : ''}`}
                onClick={() => onChange(o.id)}
              >
                {on && <motion.span layoutId="tswitch-pill" className="tswitch__pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <span className="tswitch__label">{o.id === 'all' ? <>All<span className="hide-sm"> work</span></> : o.short}</span>
                <span className="tswitch__n mono">{countFor(o.id)}</span>
              </button>
            )
          })}
        </div>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ section */

export default function Work({ track, onTrack }) {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.from('.work__title .w', {
          yPercent: 100, duration: 1.3, ease: 'expo.out', stagger: 0.08,
          scrollTrigger: { trigger: '.work__head', start: 'top 80%' },
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  const change = (id) => {
    if (id === track) return
    onTrack(id)
    const anchor = document.getElementById('work-groups')
    if (anchor && anchor.getBoundingClientRect().top < 0) {
      const reduce = window.matchMedia(MQ.reduce).matches
      window.scrollTo({ top: anchor.getBoundingClientRect().top + window.scrollY - 150, behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  return (
    <section className="work" id="work" ref={root} aria-labelledby="work-title">
      <header className="work__head wrap">
        <p className="kicker mono"><span>Chapter 01</span><i />Selected work</p>
        <h2 className="work__title" id="work-title">
          <span className="m"><span className="w">The</span></span>{' '}
          <span className="m"><span className="w outline">work,</span></span><br />
          <span className="m"><span className="w serif">sorted by role.</span></span>
        </h2>
        <p className="work__intro">Software engineering, machine learning and data analytics, each in one place. Pick a role to see only that work. Each view has its own link.</p>
      </header>

      <TrackSwitcher track={track} onChange={change} />

      <div id="work-groups" className="work__groups" role="tabpanel" aria-labelledby={`tab-${track}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={track}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <Groups track={track} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
