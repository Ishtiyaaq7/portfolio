import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const PROJECTS = [
  {
    num: '01',
    type: 'Web Development',
    name: 'Conversion Landing Page',
    desc: 'High-performance landing page for a SaaS startup. Sub-1s load. +38% sign-up rate.',
    year: '2024',
  },
  {
    num: '02',
    type: 'Micro SaaS',
    name: 'AI Writing Tool',
    desc: 'End-to-end AI content platform with billing, prompt engineering, and analytics dashboard.',
    year: '2024',
  },
  {
    num: '03',
    type: 'SEO',
    name: '5 Clients — Page 1',
    desc: '320% combined traffic uplift across e-commerce, SaaS, and local services verticals.',
    year: '2023–24',
  },
]

export default function Work() {
  const sectionRef = useRef(null)
  const rowRefs    = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      rowRefs.current.forEach((row) => {
        if (!row) return

        gsap.fromTo(
          row,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 80%',
              once: true,
              onEnter: () => row.classList.add('line-in'),
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-28 md:py-40 px-8 md:px-14"
    >
      {/* Header */}
      <div className="mb-20 md:mb-28 flex items-end justify-between">
        <span className="font-mono text-[0.6rem] tracking-[0.3em] text-dim uppercase">
          03 — Selected Work
        </span>
        <span className="font-mono text-[0.6rem] tracking-[0.2em] text-dim hidden md:block">
          2023 – 2024
        </span>
      </div>

      {/* Rows */}
      <div>
        {PROJECTS.map((p, i) => (
          <div
            key={p.num}
            ref={(el) => (rowRefs.current[i] = el)}
            className="work-row"
            style={{ opacity: 0 }}
            data-hover
          >
            {/* Left: number + type */}
            <div className="shrink-0 w-28 md:w-48">
              <span
                className="font-display text-dim block"
                style={{ fontSize: 'clamp(2rem, 5vw, 6rem)', lineHeight: 1 }}
              >
                {p.num}
              </span>
              <span className="font-mono text-[0.6rem] tracking-[0.2em] text-dim uppercase mt-1 block">
                {p.type}
              </span>
            </div>

            {/* Center: project name */}
            <div className="flex-1 px-8 md:px-14">
              <h3
                className="font-display text-ice group-hover:text-accent transition-colors duration-300"
                style={{ fontSize: 'clamp(1.8rem, 5vw, 6rem)', lineHeight: 0.92 }}
              >
                {p.name}
              </h3>
              <p className="font-mono text-muted text-xs mt-3 max-w-md leading-relaxed hidden md:block">
                {p.desc}
              </p>
            </div>

            {/* Right: year + arrow */}
            <div className="shrink-0 flex items-center gap-4 ml-auto">
              <span className="font-mono text-[0.6rem] text-dim hidden md:block">{p.year}</span>
              <div
                className="w-10 h-10 border border-[#2a2a2a] rounded-full flex items-center justify-center text-muted text-xs hover:border-accent hover:text-accent transition-all duration-300"
              >
                ↗
              </div>
            </div>
          </div>
        ))}

        {/* Closing border */}
        <div className="border-t border-[#1a1a1a]" />
      </div>
    </section>
  )
}
