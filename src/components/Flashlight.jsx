import { useEffect, useRef } from 'react'
import { isLowPowerDevice, prefersReducedMotion } from '../hooks/useLowPower.js'

/**
 * Flashlight — reveals a hidden "lit" layer through a torch beam that follows the pointer.
 *
 * The lit layer is real content rendered on top of the base layer and masked with a
 * radial gradient, so the beam uncovers what is underneath rather than painting a circle.
 * Pointer position is written straight to CSS custom properties from a rAF loop, so
 * React never re-renders while the beam moves.
 *
 * Props
 *  - lit        ReactNode  the layer revealed by the beam (keep it aria-hidden; it must
 *                          repeat the base layout so the two layers line up)
 *  - radius     number     beam radius in px (default 230)
 *  - dim        number     0–1, how much the base darkens outside the beam (default .45)
 *  - wander     boolean    drift the beam on its own while idle / on touch (default true)
 *  - rest       [x, y]     resting position, as fractions of the box (default [.68, .42])
 *  - className  string
 */
export default function Flashlight({
  children,
  lit,
  radius = 230,
  dim = 0.45,
  wander = true,
  rest = [0.68, 0.42],
  className = '',
  as: Tag = 'div',
  ...props
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = prefersReducedMotion()
    const lowPower = isLowPowerDevice()

    const state = {
      x: 0, y: 0, r: radius,          // rendered
      tx: 0, ty: 0, tr: radius,       // target
      w: 1, h: 1,
      lastInput: -Infinity,
      inView: true,
      raf: 0,
      t0: performance.now(),
    }

    const measure = () => {
      const b = el.getBoundingClientRect()
      state.w = b.width
      state.h = b.height
    }
    const placeAtRest = () => {
      state.tx = state.x = rest[0] * state.w
      state.ty = state.y = rest[1] * state.h
    }
    const write = () => {
      el.style.setProperty('--fx', `${state.x.toFixed(1)}px`)
      el.style.setProperty('--fy', `${state.y.toFixed(1)}px`)
      el.style.setProperty('--fr', `${state.r.toFixed(1)}px`)
    }

    measure()
    placeAtRest()
    el.style.setProperty('--fdim', String(dim))

    // Reduced motion: a still beam that only jumps where the visitor points. No easing, no drift.
    if (reduce) {
      state.r = radius * 1.15
      write()
      const onMove = (e) => {
        const b = el.getBoundingClientRect()
        state.x = e.clientX - b.left
        state.y = e.clientY - b.top
        write()
      }
      el.addEventListener('pointerdown', onMove)
      const ro = new ResizeObserver(() => { measure(); placeAtRest(); write() })
      ro.observe(el)
      return () => { el.removeEventListener('pointerdown', onMove); ro.disconnect() }
    }

    const ease = lowPower ? 1 : 0.14
    const canWander = wander && !lowPower

    const loop = (now) => {
      state.raf = 0
      if (!state.inView) return
      const idle = now - state.lastInput > 2600
      if (canWander && idle) {
        // Slow Lissajous drift so touch visitors (and idle desktops) still see the effect.
        const t = (now - state.t0) / 1000
        state.tx = state.w * (0.5 + 0.3 * Math.sin(t * 0.37))
        state.ty = state.h * (0.45 + 0.22 * Math.sin(t * 0.53 + 1.3))
        state.tr = radius * 0.9
      }
      state.x += (state.tx - state.x) * ease
      state.y += (state.ty - state.y) * ease
      state.r += (state.tr - state.r) * 0.1
      write()
      const settled =
        Math.abs(state.tx - state.x) < 0.3 && Math.abs(state.ty - state.y) < 0.3 && Math.abs(state.tr - state.r) < 0.3
      if (!settled || (canWander && idle)) state.raf = requestAnimationFrame(loop)
    }
    const kick = () => { if (!state.raf && state.inView) state.raf = requestAnimationFrame(loop) }

    const onMove = (e) => {
      const b = el.getBoundingClientRect()
      state.tx = e.clientX - b.left
      state.ty = e.clientY - b.top
      state.tr = e.pointerType === 'touch' ? radius * 0.8 : radius
      state.lastInput = performance.now()
      kick()
    }
    const onLeave = (e) => {
      if (e.pointerType === 'touch') return
      state.lastInput = -Infinity // hand control back to the drift
      if (!canWander) { state.tx = rest[0] * state.w; state.ty = rest[1] * state.h }
      kick()
    }

    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerdown', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)

    const io = new IntersectionObserver(([entry]) => {
      state.inView = entry.isIntersecting
      if (state.inView) kick()
    })
    io.observe(el)
    const ro = new ResizeObserver(() => { measure(); kick() })
    ro.observe(el)

    write()
    kick()

    return () => {
      cancelAnimationFrame(state.raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerdown', onMove)
      el.removeEventListener('pointerleave', onLeave)
      io.disconnect()
      ro.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [radius, dim, wander, rest[0], rest[1]])

  return (
    <Tag ref={ref} className={`flashlight ${className}`} {...props}>
      {children}
      <div className="flashlight__dim" aria-hidden="true" />
      <div className="flashlight__lit" aria-hidden="true">{lit}</div>
      <div className="flashlight__glow" aria-hidden="true" />
    </Tag>
  )
}
