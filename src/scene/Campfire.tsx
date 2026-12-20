import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, InstancedMesh, MathUtils, Object3D, PointLight } from 'three'
import Sun from './Sun'
import GuitarModel from './GuitarModel'
import { scroll } from './store'
import { scenes } from './scenes'

const FZ = -6 // fire position (x = 0)

// Lives at the root so the light count never changes (no shader recompiles)
export function FireLight() {
  const l = useRef<PointLight>(null!)
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    const on = scenes[scroll.scene].id === 'campfire'
    const target = on ? 28 + Math.sin(t * 17) * 4 + Math.sin(t * 7) * 3 : 0
    l.current.intensity = MathUtils.damp(l.current.intensity, target, 3, dt)
  })
  return <pointLight ref={l} position={[0, 1.4, FZ]} color="#ff8a3d" distance={35} decay={2} intensity={0} />
}

function Flame() {
  const g = useRef<Group>(null!)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    g.current.scale.set(1 + 0.08 * Math.sin(t * 13), 1 + 0.18 * Math.sin(t * 9 + 1) + 0.05 * Math.sin(t * 23), 1 + 0.08 * Math.cos(t * 11))
  })
  return (
    <group ref={g} position={[0, 0.2, FZ]}>
      <mesh position={[0, 0.8, 0]}>
        <coneGeometry args={[0.55, 1.6, 10]} />
        <meshBasicMaterial color="#ff6a00" transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, 0.6, 0]}>
        <coneGeometry args={[0.38, 1.2, 10]} />
        <meshBasicMaterial color="#ffb300" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <coneGeometry args={[0.2, 0.8, 10]} />
        <meshBasicMaterial color="#fff2a8" />
      </mesh>
    </group>
  )
}

function Sparks() {
  const N = 40
  const ref = useRef<InstancedMesh>(null!)
  const dummy = useMemo(() => new Object3D(), [])
  const d = useMemo(
    () => Array.from({ length: N }, () => ({ x: (Math.random() - 0.5) * 0.6, y: Math.random() * 4, z: (Math.random() - 0.5) * 0.6, vx: (Math.random() - 0.5) * 0.5, vy: 0.8 + Math.random() * 1.2 })),
    []
  )
  useFrame((_, dt) => {
    d.forEach((s, i) => {
      s.y += s.vy * dt
      s.x += s.vx * dt
      if (s.y > 5) { s.y = 0.6; s.x = (Math.random() - 0.5) * 0.6; s.z = (Math.random() - 0.5) * 0.6 }
      dummy.position.set(s.x, s.y, FZ + s.z)
      dummy.scale.setScalar(1 - s.y / 5)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false}>
      <boxGeometry args={[0.07, 0.07, 0.07]} />
      <meshBasicMaterial color="#ffb347" />
    </instancedMesh>
  )
}

function Fireflies() {
  const N = 24
  const ref = useRef<InstancedMesh>(null!)
  const dummy = useMemo(() => new Object3D(), [])
  const f = useMemo(
    () => Array.from({ length: N }, () => ({ x: (Math.random() - 0.5) * 28, y: 0.6 + Math.random() * 2.6, z: 4 - Math.random() * 26, ph: Math.random() * 10, sp: 0.3 + Math.random() * 0.6 })),
    []
  )
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    f.forEach((p, i) => {
      dummy.position.set(p.x + Math.sin(t * p.sp + p.ph) * 1.5, p.y + Math.sin(t * p.sp * 1.7 + p.ph) * 0.5, p.z + Math.cos(t * p.sp + p.ph) * 1.5)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false}>
      <boxGeometry args={[0.1, 0.1, 0.1]} />
      <meshBasicMaterial color="#d9ff6a" />
    </instancedMesh>
  )
}

export default function Campfire() {
  const pines = useMemo(
    () =>
      Array.from({ length: 60 }, () => {
        const side = Math.random() < 0.5 ? -1 : 1
        return { x: side * (9 + Math.random() * 36), z: 2 - Math.random() * 70, s: 1 + Math.random() * 1.4, c: Math.random() < 0.5 ? '#143d33' : '#1c5a46' }
      }),
    []
  )
  const hills: [number, number, number, number, number][] = [[-60, -100, 45, 16, 30], [-15, -110, 50, 14, 28], [40, -105, 48, 18, 30], [85, -95, 40, 13, 26]]

  return (
    <group>
      <Sun position={[-30, 40, -150]} color="#eaf0ff" size={6} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -60]}>
        <planeGeometry args={[400, 260]} />
        <meshStandardMaterial color="#14241c" />
      </mesh>
      {hills.map(([x, z, sx, sy, sz], i) => (
        <mesh key={i} position={[x, -4, z]} scale={[sx, sy, sz]}>
          <sphereGeometry args={[1, 8, 6]} />
          <meshStandardMaterial color="#101b2b" flatShading />
        </mesh>
      ))}
      {pines.map((t, i) => (
        <group key={i} position={[t.x, 0, t.z]} scale={t.s}>
          <mesh position={[0, 0.6, 0]}>
            <cylinderGeometry args={[0.18, 0.22, 1.2, 6]} />
            <meshStandardMaterial color="#2b1b10" />
          </mesh>
          <mesh position={[0, 2.4, 0]}>
            <coneGeometry args={[1.2, 3, 6]} />
            <meshStandardMaterial color={t.c} flatShading />
          </mesh>
          <mesh position={[0, 4.2, 0]}>
            <coneGeometry args={[0.85, 2.4, 6]} />
            <meshStandardMaterial color={t.c} flatShading />
          </mesh>
        </group>
      ))}

      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.22, FZ]} rotation={[0, (i * Math.PI * 2) / 3, Math.PI / 2 - 0.15]}>
          <cylinderGeometry args={[0.14, 0.14, 1.7, 8]} />
          <meshStandardMaterial color="#4a2c14" />
        </mesh>
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 1.15, 0.15, FZ + Math.sin(a) * 1.15]}>
            <dodecahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial color="#555a66" flatShading />
          </mesh>
        )
      })}

      <Flame />
      <Sparks />
      <Fireflies />
      <GuitarModel position={[3, 0.8, -4.5]} rotation={[0, -0.5, -0.3]} scale={0.5} />
    </group>
  )
}