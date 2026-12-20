import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, Mesh } from 'three'

export default function Gate({ z, color = '#00e5ff' }: { z: number; color?: string }) {
  const inner = useRef<Mesh>(null!)
  const c = useMemo(() => new Color(color).multiplyScalar(3), [color])

  useFrame((_, dt) => {
    inner.current.rotation.z += dt * 0.4
  })

  return (
    <group position={[0, 3, z]}>
      <mesh>
        <torusGeometry args={[7, 0.08, 16, 128]} />
        <meshBasicMaterial color={c} toneMapped={false} />
      </mesh>
      {/* 6 tubular segments = a slowly rotating hexagon */}
      <mesh ref={inner}>
        <torusGeometry args={[6.2, 0.03, 8, 6]} />
        <meshBasicMaterial color={c} toneMapped={false} />
      </mesh>
    </group>
  )
}