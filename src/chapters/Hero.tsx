import { Chapter } from './Chapter'
import { profile } from '../data/profile'

export default function Hero() {
  return (
    <Chapter id="hero" scene={0} align="center">
      <div data-reveal className="rounded-3xl border border-white/15 bg-slate-950/80 px-8 py-10 text-center backdrop-blur-xl md:px-16">
        <p className="font-display text-xs tracking-[0.4em] text-amber-300">HELLO WORLD, I'M</p>
        <h1 className="my-3 bg-gradient-to-r from-amber-300 via-pink-400 to-cyan-300 bg-clip-text font-display text-5xl font-black text-transparent md:text-8xl">
          {profile.name.toUpperCase()}
        </h1>
        <p className="text-lg text-white md:text-2xl">{profile.role}</p>
        <p className="mt-1 text-slate-300">Java · Angular · Node · React · AWS</p>
        <p className="mt-8 animate-bounce text-sm tracking-[0.3em] text-pink-300">SCROLL TO BEGIN ↓</p>
      </div>
    </Chapter>
  )
}