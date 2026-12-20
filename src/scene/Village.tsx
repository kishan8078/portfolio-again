import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import Sun from './Sun'

const bodies = ['#e76f51', '#f4a261', '#2a9d8f', '#e9c46a', '#7b6cf6', '#ef476f']
const makeRng = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

function Windmill({ position }: { position: [number, number, number] }) {
  const blades = useRef<Group>(null!)
  useFrame((_, dt) => { blades.current.rotation.z += dt * 0.8 })
  return (
    <group position={position}>
      <mesh position={[0, 3, 0]}>
        <cylinderGeometry args={[1.1, 1.8, 6, 8]} />
        <meshStandardMaterial color="#f1e3c8" flatShading />
      </mesh>
      <mesh position={[0, 6.6, 0]}>
        <coneGeometry args={[1.5, 1.6, 8]} />
        <meshStandardMaterial color="#8a3b2e" flatShading />
      </mesh>
      <group ref={blades} position={[0, 5.8, 1.3]}>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
            <mesh position={[0, 2.6, 0]}>
              <boxGeometry args={[0.7, 5, 0.06]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

export default function Village() {
  const { houses, trees } = useMemo(() => {
    const r = makeRng(7)
    const houses = Array.from({ length: 20 }, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1
      return { x: side * (7 + r() * 4), z: 16 - Math.floor(i / 2) * 9.5, side, color: bodies[Math.floor(r() * bodies.length)] }
    })
    const trees = Array.from({ length: 80 }, () => {
      const side = r() < 0.5 ? -1 : 1
      return { x: side * (r() < 0.3 ? 3.5 + r() * 0.8 : 13 + r() * 30), z: 22 - r() * 100, s: 0.8 + r() }
    })
    return { houses, trees }
  }, [])

  return (
    <group>
      <Sun position={[-20, 9, -120]} color="#ffe0a8" size={9} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -60]}>
        <planeGeometry args={[400, 260]} />
        <meshStandardMaterial color="#5fa86a" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -60]}>
        <planeGeometry args={[5, 260]} />
        <meshStandardMaterial color="#d9b77e" />
      </mesh>

      <Windmill position={[-17, 0, -30]} />

      {houses.map((h, i) => (
        <group key={i} position={[h.x, 0, h.z]} rotation={[0, h.side < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
          <mesh position={[0, 1.2, 0]}>
            <boxGeometry args={[3, 2.4, 3.4]} />
            <meshStandardMaterial color={h.color} flatShading />
          </mesh>
          <mesh position={[0, 3.2, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[2.9, 1.6, 4]} />
            <meshStandardMaterial color="#7a2e2e" flatShading />
          </mesh>
          <mesh position={[0, 0.65, 1.72]}>
            <boxGeometry args={[0.7, 1.3, 0.1]} />
            <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.8} />
          </mesh>
          {[-0.9, 0.9].map((x) => (
            <mesh key={x} position={[x, 1.4, 1.72]}>
              <boxGeometry args={[0.6, 0.6, 0.1]} />
              <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.8} />
            </mesh>
          ))}
        </group>
      ))}

      {trees.map((t, i) => (
        <group key={i} position={[t.x, 0, t.z]} scale={t.s}>
          <mesh position={[0, 0.6, 0]}>
            <cylinderGeometry args={[0.2, 0.25, 1.2, 6]} />
            <meshStandardMaterial color="#6b4423" />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <coneGeometry args={[1.3, 2.4, 6]} />
            <meshStandardMaterial color="#2d9d6b" flatShading />
          </mesh>
          <mesh position={[0, 3.5, 0]}>
            <coneGeometry args={[1, 2, 6]} />
            <meshStandardMaterial color="#3fbf7f" flatShading />
          </mesh>
        </group>
      ))}
    </group>
  )
}