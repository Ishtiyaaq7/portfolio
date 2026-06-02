import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const WORDS = ['I', 'BUILD', 'PRODUCTS', 'THAT', 'RANK,', 'PERFORM,', 'AND', 'CONVERT.']

export default function Statement() {
  const sectionRef = useRef(null)
  const wordRefs   = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      wordRefs.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(
          el.querySelector('.word-inner'),
          { y: '105%' },
          {
            y: '0%',
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              once: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="statement"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center px-8 md:px-14 py-32"
    >
      <div className="flex flex-wrap gap-x-[1.5vw] gap-y-[0.5vw]">
        {WORDS.map((word, i) => (
          <div
            key={i}
            ref={(el) => (wordRefs.current[i] = el)}
            className="overflow-hidden"
          >
            <div
              className="word-inner font-display text-ice"
              style={{
                fontSize: 'clamp(3rem, 10vw, 12rem)',
                lineHeight: 0.92,
                willChange: 'transform',
                transform: 'translateY(105%)',
              }}
            >
              {word}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
