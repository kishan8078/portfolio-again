import type { ReactNode } from 'react'

const accents = {
  amber: { text: 'text-amber-300', border: 'border-amber-300/40' },
  cyan: { text: 'text-cyan-300', border: 'border-cyan-300/40' },
  pink: { text: 'text-pink-300', border: 'border-pink-300/40' },
  lime: { text: 'text-lime-300', border: 'border-lime-300/40' },
  orange: { text: 'text-orange-300', border: 'border-orange-300/40' },
  violet: { text: 'text-violet-300', border: 'border-violet-300/40' },
}
export type Accent = keyof typeof accents

export function Panel({
  tag, title, accent = 'cyan', wide = false, children,
}: { tag: string; title: string; accent?: Accent; wide?: boolean; children: ReactNode }) {
  const a = accents[accent]
  return (
    <div
      data-reveal
      className={`w-full rounded-2xl border bg-slate-950/85 p-6 shadow-2xl backdrop-blur-xl md:p-8 ${a.border} ${wide ? 'max-w-2xl' : 'max-w-xl'}`}
    >
      <p className={`mb-2 font-display text-xs tracking-[0.3em] ${a.text}`}>{tag}</p>
      <h2 className="mb-4 text-2xl font-bold text-white md:text-3xl">{title}</h2>
      <div className="text-slate-200">{children}</div>
    </div>
  )
}

export function Chapter({
  id, scene, align = 'left', children,
}: { id: string; scene: number; align?: 'left' | 'right' | 'center'; children: ReactNode }) {
  const j = { left: 'md:justify-start', right: 'md:justify-end', center: 'md:justify-center' }[align]
  return (
    <section id={id} data-scene={scene} className={`flex min-h-screen items-center justify-center px-5 md:px-20 ${j}`}>
      {children}
    </section>
  )
}