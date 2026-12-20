import { useLayoutEffect, useRef } from 'react'
import { Color, InstancedMesh, Object3D } from 'three'

const COUNT = 60
const glow = new Color('#00e5ff').multiplyScalar(3) // >1 so Bloom picks it up

export default function Pillars() {
  const body = useRef<InstancedMesh>(null!)
  const strip = useRef<InstancedMesh>(null!)

  useLayoutEffect(() => {
    const o = new Object3D()
    for (let i = 0; i < COUNT; i++) {
      const side = i % 2 === 0 ? -1 : 1
      const z = 15 - Math.floor(i / 2) * 5.5
      const h = 3 + Math.random() * 14
      const x = side * (9 + Math.random() * 6)

      o.position.set(x, h / 2, z)
      o.scale.set(1.4, h, 1.4)
      o.updateMatrix()
      body.current.setMatrixAt(i, o.matrix)

      // thin glowing strip on the inner face
      o.position.set(x - side * 0.71, h / 2, z)
      o.scale.set(0.05, h, 0.5)
      o.updateMatrix()
      strip.current.setMatrixAt(i, o.matrix)
    }
    body.current.instanceMatrix.needsUpdate = true
    strip.current.instanceMatrix.needsUpdate = true
  }, [])

  return (
    <>
      <instancedMesh ref={body} args={[undefined, undefined, COUNT]} frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial color="#04070d" metalness={0.8} roughness={0.3} />
      </instancedMesh>
      <instancedMesh ref={strip} args={[undefined, undefined, COUNT]} frustumCulled={false}>
        <boxGeometry />
        <meshBasicMaterial color={glow} toneMapped={false} />
      </instancedMesh>
    </>
  )
}