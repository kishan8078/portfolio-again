import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, IcosahedronGeometry, MeshStandardMaterial } from 'three'

const geo = new IcosahedronGeometry(1, 1)
export const cloudMat = new MeshStandardMaterial({ color: '#ffffff', flatShading: true, transparent: true, opacity: 0.92 })
const puffs = [[0, 0, 0, 1.6], [2, -0.2, 0.3, 1.2], [-2, -0.3, 0.2, 1.3], [1, 0.6, -0.2, 1.1], [-0.9, 0.5, 0.1, 1.0]]

interface FieldProps {
  count: number
  y: [number, number]
  z: [number, number]
  x?: number
  scale?: [number, number]
  speed?: [number, number]
}

function CloudField({ count, y, z, x = 260, scale = [2, 4.5], speed = [1, 3.5] }: FieldProps) {
  const g = useRef<Group>(null!)
  const clouds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        pos: [(Math.random() - 0.5) * x, y[0] + Math.random() * (y[1] - y[0]), z[0] + Math.random() * (z[1] - z[0])] as [number, number, number],
        s: scale[0] + Math.random() * (scale[1] - scale[0]),
        v: speed[0] + Math.random() * (speed[1] - speed[0]),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  useFrame((_, dt) => {
    g.current.children.forEach((c, i) => {
      c.position.x += clouds[i].v * dt
      if (c.position.x > x / 2) c.position.x = -x / 2
    })
  })

  return (
    <group ref={g}>
      {clouds.map((c, i) => (
        <group key={i} position={c.pos} scale={c.s}>
          {puffs.map((p, j) => (
            <mesh key={j} geometry={geo} material={cloudMat} position={[p[0], p[1], p[2]]} scale={[p[3], p[3] * 0.7, p[3]]} />
          ))}
        </group>
      ))}
    </group>
  )
}

// Always on, never part of a scene
export default function Clouds() {
  return <CloudField count={26} y={[10, 32]} z={[-140, 30]} />
}

// Extra low layer used inside the Datacenter and Sunrise scenes
export function CloudSea() {
  return <CloudField count={40} y={[-10, -4]} z={[-120, 30]} scale={[4, 8]} speed={[0.5, 1.5]} />
}