import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const STATS = [
  { val: 3,  suffix: '',  label: 'PROJECTS DELIVERED', sub: 'End-to-end shipped'   },
  { val: 5,  suffix: '',  label: 'SEO CLIENTS',         sub: 'Ranked to Page 1'     },
  { val: 1,  suffix: '',  label: 'MICRO SAAS LAUNCHED', sub: 'AI-powered product'   },
]

export default function Stats() {
  const sectionRef = useRef(null)
  const numRefs    = useRef([])
  const itemRefs   = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger items in
      gsap.fromTo(
        itemRefs.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            once: true,
          },
        }
      )

      // Count up each number
      numRefs.current.forEach((el, i) => {
        if (!el) return
        const { val, suffix } = STATS[i]
        ScrollTrigger.create({
          trigger: el,
          start: 'top 75%',
          once: true,
          onEnter: () => {
            gsap.fromTo(
              { n: 0 },
              { n: val },
              {
                duration: 1.8,
                ease: 'power2.out',
                onUpdate() {
                  el.textContent = String(Math.round(this.targets()[0].n)).padStart(2, '0') + suffix
                },
              }
            )
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative py-28 md:py-40 px-8 md:px-14"
    >
      <span className="font-mono text-[0.6rem] tracking-[0.3em] text-dim uppercase block mb-20 md:mb-28">
        04 — By The Numbers
      </span>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-[#1a1a1a]">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            ref={(el) => (itemRefs.current[i] = el)}
            className="pt-10 md:pt-0 md:px-12 first:pt-0 first:md:pl-0 last:md:pr-0"
            style={{ opacity: 0 }}
          >
            {/* Number */}
            <div
              ref={(el) => (numRefs.current[i] = el)}
              className="font-display text-ice"
              style={{ fontSize: 'clamp(5rem, 12vw, 14rem)', lineHeight: 1 }}
            >
              {String(stat.val).padStart(2, '0')}
            </div>
            {/* Label */}
            <p className="font-display text-muted mt-4" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.5rem)' }}>
              {stat.label}
            </p>
            {/* Sub */}
            <p className="font-mono text-[0.6rem] tracking-[0.2em] text-dim uppercase mt-2">
              {stat.sub}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
