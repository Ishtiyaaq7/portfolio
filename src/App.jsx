import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { Observer } from 'gsap/Observer'
import { CustomEase } from 'gsap/CustomEase'

import { useLenis } from './hooks/useLenis.js'
import * as Scene from './webgl/scene.js'

import Preloader    from './components/Preloader.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import Navbar       from './components/Navbar.jsx'
import Hero         from './components/Hero.jsx'
import Statement    from './components/Statement.jsx'
import Services     from './components/Services.jsx'
import Work         from './components/Work.jsx'
import Stats        from './components/Stats.jsx'
import About        from './components/About.jsx'
import Contact      from './components/Contact.jsx'
import Footer       from './components/Footer.jsx'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, Observer, CustomEase)

export default function App() {
  const canvasRef    = useRef(null)
  const navRef       = useRef(null)
  const heroRevealFn = useRef(null)
  const [loaded, setLoaded] = useState(false)

  // Smooth scroll — enabled after preloader completes
  useLenis(loaded)

  // ── Init Three.js once canvas is mounted ──
  useEffect(() => {
    if (!canvasRef.current) return
    Scene.init(canvasRef.current)
    return () => Scene.destroy()
  }, [])

  // Lock body scroll during preloader
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  // Hero passes its reveal function up via this callback
  const onHeroReady = useCallback((fn) => {
    heroRevealFn.current = fn
  }, [])

  // ── Fires when preloader animation finishes ──
  const onPreloaderDone = useCallback(() => {
    document.body.style.overflow = ''
    setLoaded(true)

    // Sequence: crystal → nav → hero
    gsap.delayedCall(0.1, () => Scene.setCrystalVisible(1))

    if (navRef.current) {
      gsap.to(navRef.current, { autoAlpha: 1, duration: 0.6, delay: 0.2, ease: 'power2.out' })
    }

    gsap.delayedCall(0.3, () => {
      if (heroRevealFn.current) heroRevealFn.current()
    })
  }, [])

  return (
    <>
      {/* Fixed WebGL canvas — sits behind all content */}
      <canvas ref={canvasRef} id="webgl-canvas" aria-hidden="true" />

      {/* Mobile fallback background (no WebGL heavy) */}
      <div className="webgl-hero-fallback md:hidden" aria-hidden="true" />

      {/* Cinematic preloader */}
      <Preloader onComplete={onPreloaderDone} />

      {/* Custom cursor — desktop only */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      {/* Navbar — ref passed so App can animate it in */}
      <div ref={navRef} style={{ opacity: 0, visibility: 'hidden' }}>
        <Navbar />
      </div>

      {/* Page sections */}
      <main>
        <Hero onReady={onHeroReady} />
        <Statement />
        <Services />
        <Work />
        <Stats />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
