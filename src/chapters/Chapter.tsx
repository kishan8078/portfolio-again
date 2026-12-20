import type { ReactNode } from 'react'

const accents = {
  neon: 'border-neon/40 text-neon',
  flame: 'border-flame/40 text-flame',
}

export function Panel({ children, accent = 'neon' }: { children: ReactNode; accent?: keyof typeof accents }) {
  return (
    <div data-reveal className={`relative max-w-xl border bg-black/50 p-6 backdrop-blur-md ${accents[accent]}`}>
      <span className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-current" />
      <span className="absolute -right-px -bottom-px h-3 w-3 border-b-2 border-r-2 border-current" />
      <div className="text-white/90">{children}</div>
    </div>
  )
}

export function Chapter({
  id,
  align = 'left',
  children,
}: {
  id: string
  align?: 'left' | 'right' | 'center'
  children: ReactNode
}) {
  const justify = { left: 'justify-start', right: 'justify-end', center: 'justify-center' }[align]
  return (
    <section id={id} className={`flex min-h-screen items-center px-6 md:px-20 ${justify}`}>
      {children}
    </section>
  )
}