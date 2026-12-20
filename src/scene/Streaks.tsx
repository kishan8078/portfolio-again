import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, InstancedMesh, Object3D } from 'three'

const N = 50

export default function Streaks() {
  const ref = useRef<InstancedMesh>(null!)
  const dummy = useMemo(() => new Object3D(), [])
  const data = useMemo(
    () =>
      Array.from({ length: N }, () => ({
        x: (Math.random() - 0.5) * 40,
        y: 0.08 + Math.random() * 0.3,
        z: 20 - Math.random() * 170,
        speed: 15 + Math.random() * 30,
        len: 4 + Math.random() * 10,
      })),
    []
  )

  useLayoutEffect(() => {
    const c = new Color()
    for (let i = 0; i < N; i++) {
      c.set(i % 4 === 0 ? '#ff6a00' : '#00e5ff').multiplyScalar(3)
      ref.current.setColorAt(i, c)
    }
    ref.current.instanceColor!.needsUpdate = true
  }, [])

  useFrame((_, dt) => {
    data.forEach((d, i) => {
      d.z += d.speed * dt
      if (d.z > 25) d.z = -150
      dummy.position.set(d.x, d.y, d.z)
      dummy.scale.set(0.05, 0.05, d.len)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false}>
      <boxGeometry />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  )
}