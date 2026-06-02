import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const SKILLS = ['WEB DEV', 'SEO', 'PAID ADS', 'MICRO SAAS', 'AI TOOLING']

const TITLE_LINES = [
  'BUILDING AT THE',
  'INTERSECTION',
  'OF AI AND CRAFT.',
]

export default function About() {
  const sectionRef = useRef(null)
  const leftRef    = useRef(null)
  const rightRef   = useRef(null)
  const skillsRef  = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          once: true,
        },
      })

      tl.fromTo(
        leftRef.current.querySelectorAll('.line-reveal'),
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1,
          stagger: 0.12,
          ease: 'power4.out',
        }
      )
      .fromTo(
        rightRef.current,
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out' },
        '-=0.7'
      )
      .fromTo(
        skillsRef.current.querySelectorAll('.skill-tag'),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, stagger: 0.08, duration: 0.5, ease: 'back.out(1.4)' },
        '-=0.4'
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 md:py-40 px-8 md:px-14"
    >
      <span className="font-mono text-[0.6rem] tracking-[0.3em] text-dim uppercase block mb-20 md:mb-28">
        05 — About
      </span>

      <div className="grid md:grid-cols-2 gap-14 md:gap-24 items-start">
        {/* Left: display headline */}
        <div ref={leftRef}>
          {TITLE_LINES.map((line, i) => (
            <div key={i} style={{ overflow: 'hidden' }}>
              <div
                className="line-reveal font-display text-ice"
                style={{
                  fontSize: 'clamp(2.2rem, 6vw, 7rem)',
                  lineHeight: 0.92,
                  clipPath: 'inset(0 0 100% 0)',
                  willChange: 'clip-path',
                }}
              >
                {line}
              </div>
            </div>
          ))}
        </div>

        {/* Right: bio + skills */}
        <div ref={rightRef} style={{ opacity: 0 }}>
          <div className="space-y-5 mb-10">
            <p className="font-mono text-sm text-muted leading-relaxed">
              AI-native developer from Chennai. I combine technical depth with marketing
              intuition — building products, ranking brands, and running campaigns that
              actually convert.
            </p>
            <p className="font-mono text-sm text-muted leading-relaxed">
              Every project ships with intention. I don't just write code — I think in
              systems, measure in outcomes, and operate with an AI-first workflow across
              the full stack.
            </p>
          </div>

          {/* Skills */}
          <div ref={skillsRef} className="flex flex-wrap gap-2">
            {SKILLS.map((s) => (
              <span key={s} className="skill-tag" data-hover>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
