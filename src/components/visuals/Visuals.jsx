import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../hooks/useLowPower.js'

/** Adds .is-playing while the element is on screen, so CSS loops only run when visible. */
function usePlayInView() {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setPlaying(e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, playing]
}

/* ---------------------------------------------------------------- SkillForge */
const CODE = [
  [['k', 'const '], ['p', 'resume'], ['', ' = '], ['k', 'await '], ['f', 'parseResume'], ['', '(upload)']],
  [['k', 'const '], ['p', 'plan'], ['', ' = '], ['k', 'await '], ['f', 'gpt4o'], ['', '.assess({']],
  [['', '  skills: resume.skills,']],
  [['', '  stages: ['], ['s', "'code'"], ['', ', '], ['s', "'adaptive'"], ['', ', '], ['s', "'logic'"], ['', '],']],
  [['', '})']],
  [['c', '// every stage fails soft — the session survives']],
  [['k', 'return '], ['f', 'score'], ['', '(plan, answers)']],
]
const STAGES = ['01 Live code', '02 Adaptive Q', '03 Logic']

export function EditorVisual() {
  const [ref, playing] = usePlayInView()
  const total = CODE.flat().reduce((n, [, t]) => n + t.length, 0)
  const [typed, setTyped] = useState(() => (prefersReducedMotion() ? total : 0))

  useEffect(() => {
    if (!playing || prefersReducedMotion()) return
    let n = typed
    let pause = 0
    const id = setInterval(() => {
      if (pause > 0) { pause--; if (pause === 0) { n = 0; setTyped(0) } return }
      n += 1
      setTyped(n)
      if (n >= total) pause = 70
    }, 38)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, total])

  let budget = typed
  const stage = Math.min(2, Math.floor((typed / total) * 3))

  return (
    <div ref={ref} className="v-editor" aria-hidden="true">
      <div className="v-editor__bar"><i /><i /><i /><span className="mono">assessment.ts</span></div>
      <pre className="v-editor__code mono">
        {CODE.map((line, li) => (
          <span className="v-editor__line" key={li}>
            <span className="v-editor__ln">{li + 1}</span>
            {line.map(([cls, txt], ti) => {
              const shown = txt.slice(0, Math.max(0, budget))
              budget -= txt.length
              return <span key={ti} className={cls ? `tk-${cls}` : undefined}>{shown}</span>
            })}
            {li === lineOf(typed) && <span className="v-editor__caret" />}
          </span>
        ))}
      </pre>
      <div className="v-editor__stages mono">
        {STAGES.map((s, i) => <span key={s} className={i <= stage ? 'on' : ''}>{s}</span>)}
      </div>
    </div>
  )
}
function lineOf(typed) {
  let n = typed
  for (let i = 0; i < CODE.length; i++) {
    const len = CODE[i].reduce((a, [, t]) => a + t.length, 0)
    if (n <= len) return i
    n -= len
  }
  return CODE.length - 1
}

/* ---------------------------------------------------------------- Scheduler */
export function SchedulerVisual() {
  const [ref, playing] = usePlayInView()
  return (
    <div ref={ref} className={`v-sched ${playing ? 'is-playing' : ''}`} aria-hidden="true">
      <div className="v-sched__queue">
        <span className="mono">PriorityQueue</span>
        {[0, 1, 2, 3, 4, 5].map((k) => <b key={k} style={{ '--k': k }} />)}
      </div>
      <div className="v-sched__lanes">
        {[
          ['worker-1', '3.2s', '0s', 'hi'],
          ['worker-2', '4.1s', '.7s', ''],
          ['worker-3', '3.6s', '1.4s', 'hi'],
          ['worker-4', '4.6s', '2.1s', ''],
        ].map(([n, dur, dl, p]) => (
          <div className="v-sched__lane" key={n}>
            <span className="mono">{n}</span>
            <i className={`v-sched__task ${p}`} style={{ '--dur': dur, '--dl': dl }} />
          </div>
        ))}
      </div>
      <div className="v-sched__foot mono"><span>synchronized · wait()/notify()</span><span>idle → sleeping</span></div>
    </div>
  )
}

/* ---------------------------------------------------------------- Eye aspect ratio */
export function EarVisual({ annotated = false }) {
  const [ref, playing] = usePlayInView()
  return (
    <div ref={ref} className={`v-ear ${playing ? 'is-playing' : ''} ${annotated ? 'v-ear--lit' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 640 380" preserveAspectRatio="xMidYMid meet">
        <defs>
          <clipPath id={annotated ? 'earClipLit' : 'earClip'}><rect x="40" y="236" width="560" height="112" rx="10" /></clipPath>
        </defs>
        {/* eye */}
        <g className="v-ear__eye">
          <path d="M200 120 Q320 20 440 120 Q320 220 200 120Z" fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.5" />
          <g className="v-ear__iris">
            <circle cx="320" cy="120" r="38" fill="none" stroke="var(--yellow)" strokeWidth="1.5" />
            <circle cx="320" cy="120" r="15" fill="var(--yellow)" />
          </g>
        </g>
        {/* six EAR landmarks */}
        <g fill="var(--red)" className="v-ear__pts">
          <circle cx="200" cy="120" r="3.5" /><circle cx="440" cy="120" r="3.5" />
          <circle cx="272" cy="76" r="3.5" /><circle cx="368" cy="76" r="3.5" />
          <circle cx="272" cy="164" r="3.5" /><circle cx="368" cy="164" r="3.5" />
        </g>
        <g stroke="var(--red)" strokeOpacity=".45" strokeDasharray="3 4">
          <line x1="272" y1="76" x2="272" y2="164" /><line x1="368" y1="76" x2="368" y2="164" /><line x1="200" y1="120" x2="440" y2="120" />
        </g>
        {/* signal */}
        <rect x="40" y="236" width="560" height="112" rx="10" fill="rgba(255,255,255,.02)" stroke="currentColor" strokeOpacity=".14" />
        <text x="56" y="258" className="v-svg-cap">EYE ASPECT RATIO · LIVE</text>
        <line x1="40" y1="318" x2="600" y2="318" stroke="var(--yellow)" strokeOpacity=".55" strokeDasharray="4 4" />
        <text x="590" y="312" textAnchor="end" className="v-svg-cap" fill="var(--yellow)">threshold</text>
        <g clipPath={`url(#${annotated ? 'earClipLit' : 'earClip'})`}>
          <path
            className="v-ear__wave"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            d="M40 286 L70 282 L100 289 L130 284 L160 288 L190 283 L220 287 L250 284 L262 338 L274 285 L304 282 L334 288 L364 283 L394 289 L424 284 L454 287 L484 283 L514 286 L526 338 L538 285 L568 282 L598 288 L628 284 L658 289 L688 283 L718 287 L748 284 L778 286 L790 338 L802 285 L832 282 L862 288"
          />
        </g>
        <g className="v-ear__alert">
          <rect x="262" y="190" width="116" height="28" rx="14" fill="var(--red)" />
          <text x="320" y="208" textAnchor="middle" className="v-svg-cap" fill="#160604" fontWeight="500">ALERT → SOS</text>
        </g>
      </svg>
    </div>
  )
}

/* ---------------------------------------------------------------- IPL win probability */
export const IPL_PATH = 'M40 210 C90 204 120 190 160 216 S230 262 270 244 S330 150 370 162 S430 220 470 178 S540 92 600 78'

export function ChartVisual() {
  return (
    <svg className="v-chart" viewBox="0 0 640 320" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id="iplArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--yellow)" stopOpacity=".28" />
          <stop offset="1" stopColor="var(--yellow)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <text x="40" y="34" className="v-svg-cap">WIN PROBABILITY · BALL BY BALL</text>
      {[90, 150, 210, 270].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="currentColor" strokeOpacity=".08" />)}
      <line x1="40" y1="210" x2="600" y2="210" stroke="currentColor" strokeOpacity=".3" strokeDasharray="3 5" />
      <text x="600" y="203" textAnchor="end" className="v-svg-cap">50%</text>
      <path className="v-chart__area" d={`${IPL_PATH} L600 290 L40 290Z`} fill="url(#iplArea)" />
      <path className="v-chart__line" d={IPL_PATH} pathLength="1" fill="none" stroke="var(--yellow)" strokeWidth="2.4" strokeLinecap="round" />
      <g className="v-chart__end">
        <circle cx="600" cy="78" r="5" fill="var(--yellow)" />
        <circle cx="600" cy="78" r="12" fill="none" stroke="var(--yellow)" strokeOpacity=".4" />
      </g>
    </svg>
  )
}
