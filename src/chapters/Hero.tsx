import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const NAME = 'YOUR NAME' // change me

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap
        .timeline({ delay: 0.4 })
        .from('.hero-char', { opacity: 0, y: 30, stagger: 0.05, duration: 0.5, ease: 'power3.out' })
        .from('.hero-sub', { opacity: 0, letterSpacing: '0.8em', duration: 1.2, ease: 'power2.out' }, '-=0.2')
        .from('.hero-hint', { opacity: 0, duration: 0.8 })
    },
    { scope: root }
  )

  return (
    <section ref={root} id="hero" className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-4xl font-black tracking-widest text-neon drop-shadow-[0_0_18px_rgba(0,229,255,0.8)] md:text-7xl">
        {NAME.split('').map((ch, i) => (
          <span key={i} className="hero-char inline-block">
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </h1>
      <p className="hero-sub mt-6 font-display text-xs tracking-[0.4em] text-white/80 md:text-base">
        SOFTWARE ENGINEER · FULL-STACK · CLOUD
      </p>
      <p className="hero-hint mt-24 animate-pulse text-sm tracking-[0.5em] text-flame">SCROLL TO ENTER THE GRID</p>
    </section>
  )
}