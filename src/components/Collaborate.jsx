import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { gsap, useGSAP, MQ } from '../lib/gsap.js'
import { useMediaQuery, prefersReducedMotion } from '../hooks/useLowPower.js'
import Hand, { PINCH } from './Hand.jsx'

/* Geometry, in SVG user units. One layout per breakpoint; the HTML button is
   positioned with percentages of the same box so strings meet it exactly. */
const LAYOUTS = {
  wide: {
    vb: [1000, 600],
    btn: { cx: 640, cy: 250, w: 380, h: 104 },
    hand: { x: 270, y: 430, rot: -30, s: 1.15 },
  },
  narrow: {
    vb: [1000, 1240],
    btn: { cx: 540, cy: 380, w: 800, h: 210 },
    hand: { x: 300, y: 880, rot: -32, s: 2.0 },
  },
}

// Where each string meets the pill, as fractions of its box (left / lower-left edge).
const ANCHORS = [
  [0.09, 0.22], [0.03, 0.5], [0.09, 0.8], [0.22, 0.93], [0.37, 0.95],
]
// Tiny offsets so the strings leave the fingers as a loose bundle.
const SPREAD = [[0, -2.5], [2, 0.5], [-1.5, 2.5], [2.5, -1], [0.5, 3]]
const WIDTHS = [1.2, 1.6, 1.1, 1.4, 1.0]

const rad = (d) => (d * Math.PI) / 180

function handTransform(h, dx = 0, dy = 0, drot = 0) {
  // Place the hand so that PINCH lands on (h.x, h.y).
  const r = rad(h.rot + drot)
  const px = (PINCH.x * Math.cos(r) - PINCH.y * Math.sin(r)) * h.s
  const py = (PINCH.x * Math.sin(r) + PINCH.y * Math.cos(r)) * h.s
  return { tx: h.x - px + dx, ty: h.y - py + dy, r: h.rot + drot }
}

function localToStage(h, t, lx, ly) {
  const r = rad(t.r)
  return {
    x: t.tx + (lx * Math.cos(r) - ly * Math.sin(r)) * h.s,
    y: t.ty + (lx * Math.sin(r) + ly * Math.cos(r)) * h.s,
  }
}

const easeOut = (x) => 1 - Math.pow(1 - x, 3)
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

/** 0 → 1 → 0 tug every `period` seconds: quick pull, slow release, rest. */
function tug(t, period = 3.8) {
  const p = (t % period) / period
  if (p < 0.16) return easeOut(p / 0.16)
  if (p < 0.52) return 1 - easeInOut((p - 0.16) / 0.36)
  return 0
}

function GlossyButton({ onOpen, hideSurface }) {
  const ref = useRef(null)
  // Framer owns the tilt, lift and light sweep of the button itself.
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [9, -9]), { stiffness: 260, damping: 22 })
  const ry = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 260, damping: 22 })
  const gx = useTransform(mx, [0, 1], ['20%', '80%'])

  const onMove = (e) => {
    const b = ref.current.getBoundingClientRect()
    mx.set((e.clientX - b.left) / b.width)
    my.set((e.clientY - b.top) / b.height)
  }
  const reset = () => { mx.set(0.5); my.set(0.5) }

  return (
    <motion.button
      ref={ref}
      type="button"
      className="gbtn"
      onClick={(e) => onOpen(e, 'collab')}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX: rx, rotateY: ry, '--gx': gx }}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      whileTap="tap"
      variants={{
        rest: { y: 0, scale: 1 },
        hover: { y: -6, scale: 1.02 },
        tap: { y: 1, scale: 0.97 },
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      aria-haspopup="dialog"
    >
      {!hideSurface && (
        <motion.span layoutId="collab-surface" className="gbtn__surface" style={{ borderRadius: 999 }} aria-hidden="true">
          <span className="gbtn__gloss" />
          <motion.span
            className="gbtn__sweep"
            variants={{ rest: { x: '-130%' }, hover: { x: '130%' }, tap: { x: '130%' } }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.span>
      )}
      <motion.span
        className="gbtn__shadow"
        aria-hidden="true"
        variants={{ rest: { opacity: 0.55, scale: 1 }, hover: { opacity: 0.85, scale: 1.04 }, tap: { opacity: 0.4, scale: 0.98 } }}
      />
      <span className="gbtn__label">Let’s collaborate</span>
    </motion.button>
  )
}

export default function Collaborate({ onOpen, morphing }) {
  const root = useRef(null)
  const stage = useRef(null)
  const handRef = useRef(null)
  const pullRef = useRef(null)
  const strings = useRef([])
  const narrow = useMediaQuery('(max-width: 700px)')
  const L = narrow ? LAYOUTS.narrow : LAYOUTS.wide
  const [vw, vh] = L.vb
  const b = L.btn
  const anchors = ANCHORS.map(([fx, fy]) => ({ x: b.cx - b.w / 2 + fx * b.w, y: b.cy - b.h / 2 + fy * b.h }))

  // String physics: rAF writes path `d`, hand transform and button pull directly — no re-renders.
  useEffect(() => {
    const reduce = prefersReducedMotion()
    const st = stage.current
    let raf = 0
    let inView = false
    let pointer = null
    let lag = 0
    const t0 = performance.now()

    const frame = (now) => {
      const t = (now - t0) / 1000
      const k = reduce ? 0 : tug(t)
      lag += (k - lag) * 0.08
      const ht = handTransform(L.hand, -18 * k, 11 * k, -3 * k)
      handRef.current?.setAttribute('transform', `translate(${ht.tx.toFixed(2)} ${ht.ty.toFixed(2)}) rotate(${ht.r.toFixed(2)}) scale(${L.hand.s})`)

      // Button drifts toward the hand a beat later.
      const bdx = -9 * lag
      const bdy = 5 * lag
      const scale = st ? st.clientWidth / vw : 1
      if (pullRef.current) pullRef.current.style.transform = `translate3d(${(bdx * scale).toFixed(2)}px, ${(bdy * scale).toFixed(2)}px, 0) rotate(${(-1.2 * lag).toFixed(3)}deg)`

      strings.current.forEach((path, i) => {
        if (!path) return
        const p0 = localToStage(L.hand, ht, PINCH.x + SPREAD[i][0], PINCH.y + SPREAD[i][1])
        const p3 = { x: anchors[i].x + bdx, y: anchors[i].y + bdy }
        const dx = p3.x - p0.x
        const dy = p3.y - p0.y
        const sag = (reduce ? 22 : 30) * (1 - 0.85 * k) * (narrow ? 1.6 : 1)
        const sway = reduce ? 0 : Math.sin(t * (0.9 + i * 0.17) + i * 1.7) * (6 + i) * (1 - k)
        const c1 = { x: p0.x + dx * 0.33 + sway * 0.4, y: p0.y + dy * 0.33 + sag + sway }
        const c2 = { x: p0.x + dx * 0.68 - sway * 0.3, y: p0.y + dy * 0.68 + sag * 0.55 - sway * 0.6 }
        if (pointer) {
          ;[c1, c2].forEach((c) => {
            const ddx = c.x - pointer.x
            const ddy = c.y - pointer.y
            const d = Math.hypot(ddx, ddy)
            const R = narrow ? 220 : 130
            if (d < R && d > 0.01) {
              const f = (1 - d / R) * (narrow ? 34 : 20)
              c.x += (ddx / d) * f
              c.y += (ddy / d) * f
            }
          })
        }
        path.setAttribute('d', `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`)
      })
      raf = inView && !reduce ? requestAnimationFrame(frame) : 0
    }

    const onMove = (e) => {
      const r = st.getBoundingClientRect()
      pointer = { x: ((e.clientX - r.left) / r.width) * vw, y: ((e.clientY - r.top) / r.height) * vh }
      if (reduce) frame(performance.now())
    }
    const onLeave = () => { pointer = null }
    st.addEventListener('pointermove', onMove, { passive: true })
    st.addEventListener('pointerleave', onLeave)

    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting
      if (inView && !raf) raf = requestAnimationFrame(frame)
    })
    io.observe(st)
    frame(performance.now()) // first paint, even before it scrolls in

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      st.removeEventListener('pointermove', onMove)
      st.removeEventListener('pointerleave', onLeave)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [narrow])

  // Entrance — GSAP owns opacity/dash/position of the wrappers, never the button itself.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 65%' } })
        tl.from('.cb-title .w', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: 0.07 })
          .from('.cb-kicker, .cb-sub', { autoAlpha: 0, y: 20, duration: 1, ease: 'expo.out', stagger: 0.08 }, '<0.2')
          .from('.cb-hand-enter', { x: -220, y: 220, autoAlpha: 0, duration: 1.5, ease: 'expo.out' }, '<0.1')
          .fromTo('.cb-string', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power3.inOut', stagger: 0.09 }, '<0.35')
          .from('.cb-btn-enter', { scale: 0.7, autoAlpha: 0, duration: 1.2, ease: 'elastic.out(1, 0.6)' }, '<0.5')
          .from('.cb-notes > *', { autoAlpha: 0, y: 16, duration: 0.9, ease: 'expo.out', stagger: 0.08 }, '<0.3')
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="collab" id="contact" ref={root} aria-labelledby="collab-title">
      <div className="wrap cb-head">
        <p className="kicker mono cb-kicker"><span>Chapter 06</span><i />Hire me</p>
        <h2 className="cb-title" id="collab-title">
          <span className="m"><span className="w">Got something</span></span><br />
          <span className="m"><span className="w serif">worth building?</span></span>
        </h2>
        <p className="cb-sub">I’m looking for Summer 2027 software and AI engineering internships — and the occasional good side project. Pull the string.</p>
      </div>

      <div className="cb-stage" ref={stage} style={{ aspectRatio: `${vw} / ${vh}` }}>
        <svg className="cb-svg" viewBox={`0 0 ${vw} ${vh}`} aria-hidden="true">
          <defs>
            <filter id="cbShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000" floodOpacity=".18" />
            </filter>
          </defs>
          <g className="cb-strings">
            {ANCHORS.map((_, i) => (
              <path
                key={i}
                ref={(el) => (strings.current[i] = el)}
                className="cb-string"
                pathLength="1"
                fill="none"
                stroke="#111"
                strokeWidth={WIDTHS[i] * (narrow ? 1.7 : 1)}
                strokeLinecap="round"
              />
            ))}
          </g>
          <g className="cb-hand-enter" filter="url(#cbShadow)">
            <g ref={handRef}><Hand /></g>
          </g>
        </svg>

        <div
          className="cb-btn-pos"
          style={{
            left: `${((b.cx - b.w / 2) / vw) * 100}%`,
            top: `${((b.cy - b.h / 2) / vh) * 100}%`,
            width: `${(b.w / vw) * 100}%`,
            height: `${(b.h / vh) * 100}%`,
          }}
        >
          <div className="cb-btn-enter">
            <div className="cb-btn-pull" ref={pullRef}>
              <GlossyButton onOpen={onOpen} hideSurface={morphing} />
            </div>
          </div>
        </div>

        <div className="cb-notes mono" aria-hidden="true">
          <span className="cb-note cb-note--a">Fig. 06 — Hand-drawn, slightly impatient.</span>
          <span className="cb-note cb-note--b">Hyderabad, India · IST (UTC+5:30)</span>
        </div>
      </div>
    </section>
  )
}
