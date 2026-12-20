import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Scene from './scene/Scene'
import { scroll } from './scene/store'
import { useLenis } from './hooks/useLenis'
import Hero from './chapters/Hero'
import Origin from './chapters/Origin'
import Toolbox from './chapters/Toolbox'
import { Chapter, Panel } from './chapters/Chapter'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function App() {
  const main = useRef<HTMLElement>(null)
  useLenis()

  useGSAP(
    () => {
      // Scroll progress -> camera
      ScrollTrigger.create({
        trigger: '#story',
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scroll.progress = self.progress
        },
      })

      // HUD progress bar
      gsap.to('#hud-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: '#story', start: 'top top', end: 'bottom bottom', scrub: true },
      })

      // Reveal panels as they enter
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 50,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' },
        })
      })
    },
    { scope: main }
  )

  return (
    <>
      <Scene />
      <div
        id="hud-progress"
        className="fixed left-0 top-0 z-20 h-0.5 w-full origin-left scale-x-0 bg-neon shadow-[0_0_10px_#00e5ff]"
      />
      <main ref={main} id="story" className="relative z-10">
        <Hero />
        <Origin />
        <Toolbox />

        {/* Placeholders: we'll build these next */}
        <Chapter id="projects" align="left">
          <Panel>
            <p className="mb-2 font-display text-xs tracking-[0.3em]">// 03 · PROJECTS</p>
            <h2 className="font-display text-2xl md:text-3xl">Things I've built</h2>
          </Panel>
        </Chapter>
        <Chapter id="studio" align="right">
          <Panel accent="flame">
            <p className="mb-2 font-display text-xs tracking-[0.3em]">// 04 · THE STUDIO</p>
            <h2 className="font-display text-2xl md:text-3xl">Guitar, beats & SoundCloud</h2>
          </Panel>
        </Chapter>
        <Chapter id="contact" align="center">
          <Panel>
            <p className="mb-2 font-display text-xs tracking-[0.3em]">// 05 · CONTACT</p>
            <h2 className="font-display text-2xl md:text-3xl">End of line. Let's talk.</h2>
          </Panel>
        </Chapter>
      </main>
    </>
  )
}