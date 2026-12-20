import { scenes } from '../scene/scenes'

export default function Hud({ active, onJump }: { active: number; onJump: (i: number) => void }) {
  const m = scenes[active]
  const career = m.part === 'career'
  return (
    <>
      <div className="fixed left-4 top-4 z-20 flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/80 px-4 py-2 text-xs backdrop-blur-md">
        <span className={`h-2 w-2 rounded-full ${career ? 'bg-cyan-300' : 'bg-pink-400'}`} />
        <span className="font-display tracking-widest text-white">{career ? 'PART I · CAREER' : 'PART II · MUSIC'}</span>
        <span className="hidden text-slate-300 sm:inline">/ {m.name}</span>
      </div>
      <nav className="fixed right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 md:flex">
        {scenes.map((s, i) => (
          <button
            key={s.id}
            title={s.name}
            aria-label={s.name}
            onClick={() => onJump(i)}
            className={`h-3 w-3 rounded-full border transition ${s.part === 'career' ? 'border-cyan-300' : 'border-pink-300'} ${i === active ? 'scale-125 bg-white' : 'bg-white/20'}`}
          />
        ))}
      </nav>
    </>
  )
}