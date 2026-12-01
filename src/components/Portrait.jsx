import { useState } from 'react'
import { person } from '../data/content.js'

/**
 * The supplied portrait, art-directed with CSS (crop, tone, grain) — never altered.
 * Until /public/portrait.jpg exists, an editorial monogram plate stands in.
 */
export default function Portrait({ lit = false, eager = false }) {
  const [failed, setFailed] = useState(!person.portrait)

  if (failed) {
    return (
      <div className={`hx-portrait__img plate ${lit ? "plate--lit" : ""}`}>
        <span className="plate__mono">KP</span>
        <span className="plate__hatch" />
      </div>
    )
  }

  return (
    <img
      className={`hx-portrait__img ${lit ? 'is-lit' : ''}`}
      src={person.portrait}
      alt={lit ? '' : person.portraitAlt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager && !lit ? 'high' : undefined}
      onError={() => setFailed(true)}
      draggable="false"
    />
  )
}
