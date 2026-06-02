import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function CustomCursor() {
  const ringRef = useRef(null)
  const dotRef  = useRef(null)

  useEffect(() => {
    document.body.classList.add('cursor-ready')

    const ring = ringRef.current
    const dot  = dotRef.current

    const xRing = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3.out' })
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3.out' })
    const xDot  = gsap.quickTo(dot,  'x', { duration: 0.08 })
    const yDot  = gsap.quickTo(dot,  'y', { duration: 0.08 })

    const move = (e) => {
      xRing(e.clientX); yRing(e.clientY)
      xDot(e.clientX);  yDot(e.clientY)
    }

    const inflate = () => {
      gsap.to(ring, { width: 60, height: 60, borderColor: '#9B6DFF', duration: 0.3, ease: 'power2.out' })
      gsap.to(dot,  { scale: 0, duration: 0.2 })
    }
    const deflate = () => {
      gsap.to(ring, { width: 36, height: 36, borderColor: '#00D9FF', duration: 0.3, ease: 'power2.out' })
      gsap.to(dot,  { scale: 1, duration: 0.2 })
    }

    const attachHover = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach((el) => {
        el.addEventListener('mouseenter', inflate)
        el.addEventListener('mouseleave', deflate)
      })
    }
    attachHover()
    const interval = setInterval(attachHover, 2500)

    window.addEventListener('mousemove', move)
    return () => {
      window.removeEventListener('mousemove', move)
      clearInterval(interval)
      document.body.classList.remove('cursor-ready')
    }
  }, [])

  return (
    <>
      <div id="cursor-ring" ref={ringRef} style={{ x: -100, y: -100 }} />
      <div id="cursor-dot"  ref={dotRef}  style={{ x: -100, y: -100 }} />
    </>
  )
}
