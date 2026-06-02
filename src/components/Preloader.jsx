import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const LETTERS = 'ISHTIYAAQ'.split('')

export default function Preloader({ onComplete }) {
  const rootRef = useRef(null)
  const barRef  = useRef(null)

  useEffect(() => {
    const root    = rootRef.current
    const bar     = barRef.current
    const letters = root.querySelectorAll('.pl')

    // Initial state set by GSAP
    gsap.set(letters, { opacity: 0, y: 28 })
    gsap.set(bar, { width: '0%' })

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(root, {
          autoAlpha: 0,
          duration: 0.55,
          ease: 'power2.inOut',
          onComplete: () => {
            root.style.display = 'none'
            onComplete?.()
          },
        })
      },
    })

    tl.to(letters, {
      opacity: 1, y: 0,
      duration: 0.55,
      stagger: 0.055,
      ease: 'power3.out',
    })
    .to(bar, {
      width: '100%',
      duration: 1.3,
      ease: 'power2.inOut',
    }, '-=0.5')
    .to({}, { duration: 0.25 })
    .to(letters, {
      opacity: 0, y: -18,
      duration: 0.35,
      stagger: 0.025,
      ease: 'power2.in',
    })

    return () => tl.kill()
  }, [onComplete])

  return (
    <div id="preloader" ref={rootRef}>
      <div id="preloader-name" aria-hidden="true">
        {LETTERS.map((l, i) => (
          <span key={i} className="pl">{l}</span>
        ))}
      </div>
      <div id="preloader-bar-wrap">
        <div id="preloader-bar" ref={barRef} />
      </div>
    </div>
  )
}
