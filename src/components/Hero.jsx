import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { onHeroScroll } from '../webgl/scene.js'

const WORDS = ['ISHTIYAAQ', 'AHAMED S']

export default function Hero({ onReady }) {
  const sectionRef   = useRef(null)
  const locationRef  = useRef(null)
  const lineRef      = useRef(null)
  const scrollHintRef = useRef(null)
  const word0Ref     = useRef(null)
  const word1Ref     = useRef(null)

  // Build the reveal timeline and expose it to App via onReady
  useEffect(() => {
    const wordEls = [word0Ref.current, word1Ref.current]

    // Set initial hidden state
    gsap.set(locationRef.current,  { opacity: 0, y: 10 })
    gsap.set(wordEls,              { clipPath: 'inset(0 100% 0 0)' })
    gsap.set(lineRef.current,      { scaleX: 0, transformOrigin: 'left center' })
    gsap.set(scrollHintRef.current, { opacity: 0, y: 6 })

    const reveal = () => {
      const tl = gsap.timeline()
      tl.to(locationRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
        .to(wordEls[0], { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power4.out' }, '-=0.2')
        .to(wordEls[1], { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power4.out' }, '-=0.7')
        .to(lineRef.current,      { scaleX: 1, duration: 0.9, ease: 'power3.inOut' }, '-=0.5')
        .to(scrollHintRef.current, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      return tl
    }

    onReady?.(reveal)
  }, [onReady])

  // ScrollTrigger — text exits upward, crystal rotates
  useEffect(() => {
    const ctx = gsap.context(() => {
      const wordEls = [word0Ref.current, word1Ref.current]

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2,
        onUpdate(self) {
          const p = self.progress
          onHeroScroll(p)
          // Clip text upward as user scrolls out
          gsap.to(wordEls, {
            clipPath: `inset(${Math.min(p * 120, 100)}% 0 0 0)`,
            duration: 0.05,
            overwrite: 'auto',
          })
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Location tag — top left */}
      <div ref={locationRef} className="absolute top-24 left-8 md:left-14">
        <p className="font-mono text-[0.6rem] tracking-[0.3em] text-muted uppercase">
          AI NATIVE DEVELOPER / CHENNAI
        </p>
      </div>

      {/* Name */}
      <div className="px-8 md:px-14">
        <div
          ref={word0Ref}
          className="font-display text-ice block"
          style={{ fontSize: 'clamp(3.5rem, 15vw, 17rem)', lineHeight: 0.88, willChange: 'clip-path' }}
        >
          ISHTIYAAQ
        </div>
        <div
          ref={word1Ref}
          className="font-display text-ice block"
          style={{ fontSize: 'clamp(3.5rem, 15vw, 17rem)', lineHeight: 0.88, willChange: 'clip-path' }}
        >
          AHAMED S
        </div>

        {/* Accent line */}
        <div
          ref={lineRef}
          className="mt-6 md:mt-8 h-px"
          style={{
            width: '100%',
            maxWidth: 480,
            background: 'linear-gradient(90deg, #00D9FF, #9B6DFF)',
          }}
        />
      </div>

      {/* Scroll hint */}
      <div
        ref={scrollHintRef}
        className="absolute bottom-8 left-8 md:left-14 flex items-center gap-4"
      >
        <div className="relative w-px h-10 overflow-hidden bg-[#1a1a1a]">
          <div
            className="absolute left-0 w-full h-[40%] bg-accent"
            style={{ animation: 'scrollLine 1.6s cubic-bezier(0.76,0,0.24,1) infinite' }}
          />
        </div>
        <span className="font-mono text-[0.6rem] tracking-[0.3em] text-muted uppercase">Scroll</span>
      </div>

      <style>{`
        @keyframes scrollLine {
          0%   { top: -40%; }
          100% { top: 140%; }
        }
      `}</style>
    </section>
  )
}
