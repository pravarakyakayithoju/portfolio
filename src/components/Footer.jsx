import { useEffect, useState } from 'react'
import { contact, person } from '../data/content.js'

function useIST() {
  const fmt = () => {
    try {
      return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date())
    } catch {
      return ''
    }
  }
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 20000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function Footer() {
  const time = useIST()
  return (
    <footer className="foot">
      <div className="foot__name outline" aria-hidden="true">{person.last}</div>
      <div className="foot__row wrap">
        <span>© 2026 {person.name}</span>
        <nav className="foot__links" aria-label="Elsewhere">
          <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={contact.leetcode} target="_blank" rel="noopener noreferrer">LeetCode</a>
          <a href={contact.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
        </nav>
        <span className="mono">{person.location.split(',')[0]} · {time} IST · <a href="#top">Back to top ↑</a></span>
      </div>
    </footer>
  )
}
