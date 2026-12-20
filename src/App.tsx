import Scene from './scene/Scene'

export default function App() {
  return (
    <>
      <Scene />
      <main className="relative z-10">
        <section className="h-screen flex items-center justify-center">
          <h1 className="text-4xl md:text-7xl font-bold">Hello, I'm Kishan</h1>
        </section>
        <section className="h-screen flex items-center justify-center">
          <p className="text-xl">Chapter 2....</p>
        </section>
      </main>
    </>
  )
}