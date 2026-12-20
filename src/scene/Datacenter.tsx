import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import { Group, MathUtils } from 'three'
import Sun from './Sun'
import { CloudSea } from './Clouds'

type V3 = [number, number, number]
const islands: V3[] = [[-9, 0, -12], [9, 3, -26], [-6, -3, -40], [12, 2, -54], [0, 0, -70]]
const neon = ['#00e5ff', '#ff3d81', '#ffd166', '#8a5cff', '#3dff9a']

function Island({ position, color }: { position: V3; color: string }) {
  return (
    <group position={position}>
      <Float speed={1.5} floatIntensity={0.8} rotationIntensity={0}>
        <mesh position={[0, -3.2, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[4, 6, 7]} />
          <meshStandardMaterial color="#5b4b6e" flatShading />
        </mesh>
        <mesh>
          <cylinderGeometry args={[4, 4, 0.6, 7]} />
          <meshStandardMaterial color="#6fbf73" flatShading />
        </mesh>
        {[-2, 0, 2].map((x) => (
          <group key={x} position={[x, 1.9, 0]}>
            <mesh>
              <boxGeometry args={[1.3, 3.2, 1.3]} />
              <meshStandardMaterial color="#1b2036" metalness={0.6} roughness={0.4} />
            </mesh>
            {[-1.1, -0.4, 0.3, 1.0].map((y) => (
              <mesh key={y} position={[0, y, 0.66]}>
                <boxGeometry args={[1, 0.12, 0.04]} />
                <meshBasicMaterial color={color} />
              </mesh>
            ))}
          </group>
        ))}
      </Float>
    </group>
  )
}

function Pulses() {
  const g = useRef<Group>(null!)
  const pulses = useMemo(
    () => Array.from({ length: 12 }, () => ({ s: Math.floor(Math.random() * (islands.length - 1)), t: Math.random(), v: 0.15 + Math.random() * 0.25 })),
    []
  )
  useFrame((_, dt) => {
    g.current.children.forEach((m, i) => {
      const p = pulses[i]
      p.t += p.v * dt
      if (p.t >= 1) { p.t = 0; p.s = Math.floor(Math.random() * (islands.length - 1)) }
      const a = islands[p.s], b = islands[p.s + 1]
      m.position.set(MathUtils.lerp(a[0], b[0], p.t), MathUtils.lerp(a[1], b[1], p.t) + 2.5, MathUtils.lerp(a[2], b[2], p.t))
    })
  })
  return (
    <group ref={g}>
      {pulses.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.18, 8, 8]} />
          <meshBasicMaterial color={neon[i % neon.length]} />
        </mesh>
      ))}
    </group>
  )
}

export default function Datacenter() {
  return (
    <group>
      <Sun position={[-30, 8, -120]} color="#ffb36b" size={12} />
      <CloudSea />
      {islands.map((p, i) => <Island key={i} position={p} color={neon[i % neon.length]} />)}
      {islands.slice(0, -1).map((a, i) => (
        <Line key={i} points={[[a[0], a[1] + 2.5, a[2]], [islands[i + 1][0], islands[i + 1][1] + 2.5, islands[i + 1][2]]]} color="#bfe9ff" lineWidth={1} transparent opacity={0.5} />
      ))}
      <Pulses />
    </group>
  )
}