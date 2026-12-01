import { useCallback, useEffect, useRef, useState } from 'react'
import { LayoutGroup, MotionConfig } from 'framer-motion'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Recognition from './components/Recognition.jsx'
import Collaborate from './components/Collaborate.jsx'
import ContactOverlay from './components/ContactOverlay.jsx'
import Footer from './components/Footer.jsx'

const TRACKS = ['sde', 'ml', 'data']
const readTrack = () => {
  const t = new URLSearchParams(window.location.search).get('for')
  return TRACKS.includes(t) ? t : 'all'
}

export default function App() {
  // Which role the visitor is hiring for — shareable as /?for=sde | ml | data.
  const [track, setTrack] = useState(readTrack)
  const changeTrack = useCallback((t) => {
    setTrack(t)
    const url = new URL(window.location.href)
    if (t === 'all') url.searchParams.delete('for')
    else url.searchParams.set('for', t)
    window.history.replaceState(null, '', url)
  }, [])
  useEffect(() => {
    const onPop = () => setTrack(readTrack())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const [contactOpen, setContactOpen] = useState(false)
  const [morph, setMorph] = useState(false)
  const returnFocus = useRef(null)

  // origin 'collab' grows the dialog out of the glossy pill; anything else rises in.
  const openContact = useCallback((e, origin) => {
    returnFocus.current = e?.currentTarget ?? document.activeElement
    setMorph(origin === 'collab')
    setContactOpen(true)
  }, [])

  const closeContact = useCallback(() => {
    setContactOpen(false)
    // Give focus back to whatever opened the overlay.
    requestAnimationFrame(() => returnFocus.current?.focus?.())
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
      <a className="skip" href="#main">Skip to content</a>
      <div className="grain" aria-hidden="true" />
      <Nav onHire={(e) => openContact(e, 'nav')} />
      <main id="main">
        <Hero />
        <Work track={track} onTrack={changeTrack} />
        <About />
        <Experience track={track} />
        <Skills track={track} />
        <Recognition />
        <Collaborate onOpen={openContact} morphing={contactOpen && morph} />
      </main>
      <Footer />
      <ContactOverlay open={contactOpen} onClose={closeContact} morph={morph} />
      </LayoutGroup>
    </MotionConfig>
  )
}
