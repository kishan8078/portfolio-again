import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { Color, InstancedMesh, Object3D } from 'three'
import Sun from './Sun'
import GuitarModel from './GuitarModel'
import { CloudSea } from './Clouds'

function Lanterns() {
  const N = 20
  const ref = useRef<InstancedMesh>(null!)
  const dummy = useMemo(() => new Object3D(), [])
  const L = useMemo(
    () => Array.from({ length: N }, () => ({ x: (Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 24), y: -2 + Math.random() * 22, z: -5 - Math.random() * 55, v: 0.5 + Math.random() * 0.6, ph: Math.random() * 10 })),
    []
  )
  useLayoutEffect(() => {
    const c = new Color()
    for (let i = 0; i < N; i++) ref.current.setColorAt(i, c.set(i % 3 === 0 ? '#ff7a7a' : '#ffb347'))
    ref.current.instanceColor!.needsUpdate = true
  }, [])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    L.forEach((l, i) => {
      l.y += l.v * dt
      if (l.y > 20) l.y = -2
      dummy.position.set(l.x + Math.sin(t * 0.5 + l.ph) * 0.8, l.y, l.z)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false}>
      <boxGeometry args={[0.4, 0.55, 0.4]} />
      <meshBasicMaterial />
    </instancedMesh>
  )
}

// Both halves of the story on one island: code and music
function Island() {
  return (
    <group position={[4.5, -0.5, -9]} scale={1.2}>
      <Float speed={1.5} floatIntensity={0.8} rotationIntensity={0}>
        <mesh position={[0, -2.6, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[3.2, 5, 7]} />
          <meshStandardMaterial color="#6b5a78" flatShading />
        </mesh>
        <mesh>
          <cylinderGeometry args={[3.2, 3.2, 0.5, 7]} />
          <meshStandardMaterial color="#7ccf84" flatShading />
        </mesh>
        <group position={[-1.8, 0.25, -0.6]}>
          <mesh position={[0, 0.6, 0]}>
            <cylinderGeometry args={[0.16, 0.2, 1.2, 6]} />
            <meshStandardMaterial color="#6b4423" />
          </mesh>
          <mesh position={[0, 2, 0]}>
            <coneGeometry args={[1.1, 2.4, 6]} />
            <meshStandardMaterial color="#2d9d6b" flatShading />
          </mesh>
        </group>
        <group position={[-0.3, 0.28, 0.7]}>
          <mesh>
            <boxGeometry args={[1.2, 0.06, 0.8]} />
            <meshStandardMaterial color="#9aa3b5" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.42, -0.4]} rotation={[-0.25, 0, 0]}>
            <boxGeometry args={[1.2, 0.8, 0.05]} />
            <meshStandardMaterial color="#00b8d4" emissive="#00e5ff" emissiveIntensity={0.9} />
          </mesh>
        </group>
        <GuitarModel position={[1.5, 0.75, 0.3]} rotation={[0, -0.4, -0.3]} scale={0.38} />
      </Float>
    </group>
  )
}

export default function Sunrise() {
  return (
    <group>
      <Sun position={[18, 6, -95]} color="#ffe2a0" size={11} />
      <CloudSea />
      <Island />
      <Lanterns />
    </group>
  )
}