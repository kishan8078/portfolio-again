import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  CanvasTexture, Color, InstancedMesh, MeshStandardMaterial, NearestFilter, Object3D, RepeatWrapping, SRGBColorSpace,
} from 'three'
import Sun from './Sun'

const neon = ['#ff3d81', '#00e5ff', '#ffd166', '#8a5cff', '#3dff9a', '#ff7a00', '#4dabff']
const pick = () => neon[Math.floor(Math.random() * neon.length)]

function windowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  g.fillStyle = '#000'
  g.fillRect(0, 0, 64, 64)
  g.fillStyle = '#fff'
  for (let y = 0; y < 4; y++)
    for (let x = 0; x < 4; x++) if (Math.random() < 0.6) g.fillRect(x * 16 + 3, y * 16 + 3, 10, 10)
  const t = new CanvasTexture(c)
  t.wrapS = t.wrapT = RepeatWrapping
  t.magFilter = NearestFilter
  t.colorSpace = SRGBColorSpace
  return t
}

function Buildings() {
  const list = useMemo(() => {
    const base = windowTexture()
    return Array.from({ length: 44 }, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1
      const w = 4 + Math.random() * 4
      const d = 4 + Math.random() * 3
      const h = 8 + Math.random() * (Math.random() < 0.2 ? 40 : 26)
      const col = pick()
      const tex = base.clone()
      tex.repeat.set(w / 5, h / 5)
      tex.needsUpdate = true
      const mat = new MeshStandardMaterial({
        color: '#14172e', emissive: new Color(col), emissiveMap: tex, emissiveIntensity: 1.4, roughness: 0.6, metalness: 0.3,
      })
      return { x: side * (8 + Math.random() * 14), z: 14 - Math.floor(i / 2) * 4.2, w, d, h, col, mat }
    })
  }, [])

  return (
    <>
      {list.map((b, i) => (
        <group key={i} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.h / 2, 0]} material={b.mat}>
            <boxGeometry args={[b.w, b.h, b.d]} />
          </mesh>
          <mesh position={[0, b.h + 0.2, 0]}>
            <boxGeometry args={[b.w * 0.8, 0.4, b.d * 0.8]} />
            <meshBasicMaterial color={b.col} />
          </mesh>
        </group>
      ))}
    </>
  )
}

function Dashes() {
  const ref = useRef<InstancedMesh>(null!)
  useLayoutEffect(() => {
    const o = new Object3D()
    for (let i = 0; i < 40; i++) {
      o.position.set(0, 0.04, 20 - i * 4.5)
      o.updateMatrix()
      ref.current.setMatrixAt(i, o.matrix)
    }
    ref.current.instanceMatrix.needsUpdate = true
  }, [])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, 40]}>
      <boxGeometry args={[0.2, 0.02, 2]} />
      <meshBasicMaterial color="#ffd166" />
    </instancedMesh>
  )
}

function Traffic() {
  const N = 30
  const ref = useRef<InstancedMesh>(null!)
  const dummy = useMemo(() => new Object3D(), [])
  const cars = useMemo(
    () =>
      Array.from({ length: N }, () => {
        const left = Math.random() < 0.5
        return { x: (left ? -1 : 1) * (1 + Math.random() * 2), z: 25 - Math.random() * 145, v: 6 + Math.random() * 10, dir: left ? 1 : -1 }
      }),
    []
  )
  useLayoutEffect(() => {
    const c = new Color()
    for (let i = 0; i < N; i++) ref.current.setColorAt(i, c.set(pick()))
    ref.current.instanceColor!.needsUpdate = true
  }, [])
  useFrame((_, dt) => {
    cars.forEach((c, i) => {
      c.z += c.dir * c.v * dt
      if (c.dir > 0 && c.z > 25) c.z = -120
      if (c.dir < 0 && c.z < -120) c.z = 25
      dummy.position.set(c.x, 0.3, c.z)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false}>
      <boxGeometry args={[0.9, 0.4, 2.2]} />
      <meshBasicMaterial />
    </instancedMesh>
  )
}

export default function City() {
  return (
    <group>
      <Sun position={[30, 40, -150]} color="#e8eeff" size={6} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -60]}>
        <planeGeometry args={[400, 260]} />
        <meshStandardMaterial color="#0c0e22" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -60]}>
        <planeGeometry args={[7, 260]} />
        <meshStandardMaterial color="#1a1d3a" />
      </mesh>
      <Buildings />
      <Dashes />
      <Traffic />
    </group>
  )
}