import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, MathUtils } from 'three'
import { scroll } from './store'
import Village from './Village'
import City from './City'
import Datacenter from './Datacenter'
import Campfire from './Campfire'
import Synth from './Synth'
import Sunrise from './Sunrise'

const worlds = [Village, City, Datacenter, Campfire, Synth, Sunrise] // same order as scenes.ts
const SINK = 90

export default function Stage() {
  const refs = useRef<(Group | null)[]>([])

  useFrame((_, dt) => {
    const g = refs.current
    g.forEach((o, i) => {
      if (!o) return
      const active = i === scroll.scene
      const othersGone = g.every((p, j) => j === i || !p || p.position.y < -SINK * 0.5)
      const target = active && othersGone ? 0 : -SINK
      o.position.y = MathUtils.damp(o.position.y, target, 2.5, dt)
      o.visible = o.position.y > -SINK + 1 // hidden worlds cost nothing to render
    })
  })

  return (
    <>
      {worlds.map((World, i) => (
        <group key={i} ref={(el) => { refs.current[i] = el }} position={[0, -SINK, 0]} visible={false}>
          <World />
        </group>
      ))}
    </>
  )
}