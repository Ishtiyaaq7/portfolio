import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { activateParticles, deactivateParticles } from '../webgl/scene.js'

const CTA_WORDS = ["LET'S", 'BUILD', 'SOMETHING.']

const SOCIALS = [
  { label: 'LinkedIn', short: 'LI', href: 'https://linkedin.com' },
  { label: 'GitHub',   short: 'GH', href: 'https://github.com'  },
  { label: 'Twitter',  short: 'X',  href: 'https://x.com'       },
]

export default function Contact() {
  const sectionRef  = useRef(null)
  const wordRefs    = useRef([])
  const leftRef     = useRef(null)
  const formRef     = useRef(null)
  const dividerRef  = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [focused, setFocused] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set all hidden
      gsap.set(wordRefs.current.filter(Boolean), { clipPath: 'inset(0 100% 0 0)' })
      gsap.set([leftRef.current, formRef.current], { opacity: 0, y: 30 })
      gsap.set(dividerRef.current, { scaleX: 0, transformOrigin: 'left center' })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          once: true,
        },
      })

      tl.to(wordRefs.current.filter(Boolean), {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.1,
        stagger: 0.12,
        ease: 'power4.out',
      })
      .to(dividerRef.current, { scaleX: 1, duration: 0.8, ease: 'power3.inOut' }, '-=0.3')
      .to(leftRef.current,   { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .to(formRef.current,   { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')

      // Particle field drifts in as user scrolls through contact
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => activateParticles(self.progress),
        onLeaveBack: deactivateParticles,
        onLeave: deactivateParticles,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    gsap.to(formRef.current, {
      opacity: 0, y: -16, duration: 0.35,
      onComplete: () => setSent(true),
    })
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center px-8 md:px-14 py-24 md:py-36"
    >
      {/* Dark scrim so particles don't bleed through text */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'rgba(2,2,2,0.82)', zIndex: 0 }}
      />
      {/* Push all children above the scrim */}
      <div className="relative z-10 flex flex-col" style={{ flex: 1 }}>
      {/* Section label */}
      <span className="font-mono text-[0.6rem] tracking-[0.3em] text-dim uppercase block mb-12 md:mb-16">
        06 — Contact
      </span>

      {/* Massive CTA headline */}
      <div className="mb-12 md:mb-16 flex flex-wrap gap-x-[2vw] gap-y-0 leading-none">
        {CTA_WORDS.map((word, i) => (
          <span
            key={i}
            ref={(el) => (wordRefs.current[i] = el)}
            className="font-display text-ice block"
            style={{
              fontSize: 'clamp(2.8rem, 10vw, 11rem)',
              lineHeight: 0.88,
              clipPath: 'inset(0 100% 0 0)',
              willChange: 'clip-path',
            }}
          >
            {word}
          </span>
        ))}
      </div>

      {/* Divider line */}
      <div
        ref={dividerRef}
        className="w-full h-px mb-12 md:mb-16"
        style={{ background: 'linear-gradient(90deg, #00D9FF33, #9B6DFF33, transparent)' }}
      />

      {/* Two-column layout */}
      <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">

        {/* ── Left: contact info ── */}
        <div ref={leftRef}>
          {/* Available badge */}
          <div className="flex items-center gap-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse inline-block" />
            <span className="font-mono text-[0.65rem] tracking-[0.2em] text-accent uppercase">
              Available for Projects
            </span>
          </div>

          <p className="font-mono text-sm text-muted leading-relaxed mb-8 max-w-xs">
            Have a project in mind? I'm open to freelance work, consulting, and long-term
            partnerships. Let's make something worth building.
          </p>

          {/* Email */}
          <a
            href="mailto:ishtiyaaqahameds@ideassion.com"
            className="group flex items-center gap-3 mb-10"
            data-hover
          >
            <span className="font-mono text-[0.6rem] tracking-[0.2em] text-dim uppercase">Email</span>
            <span className="font-mono text-xs text-ice group-hover:text-accent transition-colors duration-300 underline underline-offset-4 decoration-[#2a2a2a] group-hover:decoration-accent">
              ishtiyaaqahameds@ideassion.com
            </span>
          </a>

          {/* Location + timezone */}
          <div className="flex items-center gap-3 mb-10">
            <span className="font-mono text-[0.6rem] tracking-[0.2em] text-dim uppercase">Location</span>
            <span className="font-mono text-xs text-muted">Chennai, India — IST (UTC+5:30)</span>
          </div>

          {/* Social links */}
          <div className="flex gap-3">
            {SOCIALS.map(({ label, short, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group w-10 h-10 border border-[#2a2a2a] rounded-full flex items-center justify-center font-mono text-[0.6rem] text-dim hover:border-accent hover:text-accent transition-all duration-300"
                data-hover
              >
                {short}
              </a>
            ))}
          </div>
        </div>

        {/* ── Right: form ── */}
        <div ref={formRef}>
          {sent ? (
            <div className="py-8 border-l-2 border-accent pl-6">
              <p className="font-display text-ice mb-2" style={{ fontSize: 'clamp(1.6rem, 4vw, 3rem)' }}>
                Message received.
              </p>
              <p className="font-mono text-xs text-muted leading-relaxed">
                I'll be in touch within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7" noValidate>
              {/* Name */}
              <div className="relative">
                <label className="font-mono text-[0.58rem] tracking-[0.22em] text-dim uppercase block mb-2.5">
                  Name <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full bg-transparent outline-none py-3 font-mono text-sm text-ice placeholder:text-[#2a2a2a] transition-colors duration-300"
                  style={{ borderBottom: `1px solid ${focused === 'name' ? '#00D9FF' : '#2a2a2a'}` }}
                />
              </div>

              {/* Email */}
              <div className="relative">
                <label className="font-mono text-[0.58rem] tracking-[0.22em] text-dim uppercase block mb-2.5">
                  Email <span className="text-accent">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full bg-transparent outline-none py-3 font-mono text-sm text-ice placeholder:text-[#2a2a2a] transition-colors duration-300"
                  style={{ borderBottom: `1px solid ${focused === 'email' ? '#00D9FF' : '#2a2a2a'}` }}
                />
              </div>

              {/* Message */}
              <div className="relative">
                <label className="font-mono text-[0.58rem] tracking-[0.22em] text-dim uppercase block mb-2.5">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project, timeline, and budget..."
                  className="w-full bg-transparent outline-none py-3 font-mono text-sm text-ice placeholder:text-[#2a2a2a] transition-colors duration-300 resize-none"
                  style={{ borderBottom: `1px solid ${focused === 'message' ? '#00D9FF' : '#2a2a2a'}` }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group relative w-full py-4 mt-2 overflow-hidden border border-[#2a2a2a] hover:border-accent font-mono text-[0.68rem] tracking-[0.22em] uppercase transition-colors duration-300"
                data-hover
              >
                {/* Fill on hover */}
                <span
                  className="absolute inset-0 bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
                />
                <span className="relative z-10 text-muted group-hover:text-bg transition-colors duration-300">
                  Send Message →
                </span>
              </button>

              <p className="font-mono text-[0.55rem] tracking-wider text-dim">
                By submitting, you agree to our{' '}
                <a href="/privacy" className="text-muted hover:text-accent underline underline-offset-2 transition-colors">
                  Privacy Policy
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </div>
      </div>{/* end z-10 wrapper */}
    </section>
  )
}
