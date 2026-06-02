import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const PANELS = [
  {
    num: '01',
    title: 'WEB DEVELOPMENT',
    desc: 'Landing pages, web apps, and micro SaaS built for speed and conversion. Every pixel earns its place.',
    detail: 'React · Next.js · Vite · Tailwind · Three.js',
  },
  {
    num: '02',
    title: 'SEO & ORGANIC GROWTH',
    desc: 'Keyword strategy, technical audits, and on-page execution that compounds into lasting search authority.',
    detail: 'Technical SEO · Content Strategy · Link Building · Analytics',
  },
  {
    num: '03',
    title: 'AD CAMPAIGNS',
    desc: 'ROI-first Google and Meta campaigns — creative, targeting, and iteration that turns spend into scale.',
    detail: 'Google Ads · Meta Ads · Performance Marketing · CRO',
  },
]

export default function Services() {
  const outerRef = useRef(null)
  const trackRef = useRef(null)
  const panelRefs = useRef([])
  const lineRefs  = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const totalWidth = (PANELS.length - 1) * window.innerWidth

      // Pin and scroll horizontally
      const st = ScrollTrigger.create({
        trigger: outerRef.current,
        start: 'top top',
        end: () => `+=${totalWidth}`,
        pin: true,
        anticipatePin: 1,
        scrub: 1,
        onUpdate: (self) => {
          gsap.to(trackRef.current, {
            x: -self.progress * totalWidth,
            duration: 0.1,
            overwrite: 'auto',
          })

          // Draw border lines per panel
          panelRefs.current.forEach((panel, i) => {
            const panelProgress = Math.max(0, Math.min(1, self.progress * PANELS.length - i))
            if (lineRefs.current[i]) {
              gsap.to(lineRefs.current[i], {
                scaleY: panelProgress,
                duration: 0.1,
                overwrite: 'auto',
              })
            }
          })
        },
      })

      return () => st.kill()
    }, outerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={outerRef} className="relative h-screen overflow-hidden">
      <div ref={trackRef} className="h-track" style={{ willChange: 'transform' }}>
        {PANELS.map((panel, i) => (
          <div
            key={panel.num}
            ref={(el) => (panelRefs.current[i] = el)}
            className="h-panel relative"
            style={{ background: '#0a0a0a' }}
          >
            {/* Left accent border */}
            <div
              className="absolute left-[8vw] top-0 w-px h-full"
              style={{ background: '#1a1a1a', transformOrigin: 'top center' }}
            >
              <div
                ref={(el) => (lineRefs.current[i] = el)}
                className="absolute top-0 left-0 w-full"
                style={{
                  height: '100%',
                  background: 'linear-gradient(180deg, #00D9FF, #9B6DFF)',
                  transformOrigin: 'top center',
                  transform: 'scaleY(0)',
                }}
              />
            </div>

            {/* Panel content */}
            <div className="pl-[12vw] pr-[8vw] flex flex-col justify-center h-full max-w-[50vw]">
              {/* Number */}
              <span
                className="font-display text-dim block mb-6"
                style={{ fontSize: 'clamp(4rem, 8vw, 10rem)', lineHeight: 1 }}
              >
                {panel.num}
              </span>

              {/* Title */}
              <h2
                className="font-display text-ice mb-6"
                style={{ fontSize: 'clamp(2rem, 5vw, 6rem)', lineHeight: 0.92 }}
              >
                {panel.title}
              </h2>

              {/* Description */}
              <p className="font-mono text-muted text-sm leading-relaxed mb-6" style={{ maxWidth: 420 }}>
                {panel.desc}
              </p>

              {/* Detail tags */}
              <p className="font-mono text-[0.6rem] tracking-[0.2em] text-dim uppercase">
                {panel.detail}
              </p>
            </div>

            {/* Panel number label (right) */}
            <div className="absolute bottom-10 right-[8vw]">
              <span className="font-mono text-[0.6rem] tracking-[0.3em] text-dim uppercase">
                {panel.num} / {PANELS.length.toString().padStart(2, '0')}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Section label */}
      <div className="absolute top-8 right-[8vw] z-10">
        <span className="font-mono text-[0.6rem] tracking-[0.3em] text-dim uppercase">
          02 — Services
        </span>
      </div>
    </section>
  )
}
