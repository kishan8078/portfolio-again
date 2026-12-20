import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { Color, Group } from 'three'

const glow = new Color('#00e5ff').multiplyScalar(3)

export default function Disc() {
  const g = useRef<Group>(null!)
  useFrame((_, dt) => {
    g.current.rotation.y += dt * 0.7
  })

  return (
    <Float speed={2} floatIntensity={1}>
      <group ref={g} position={[0, 4.8, 0]} rotation={[0.35, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.6, 0.09, 16, 96]} />
          <meshBasicMaterial color={glow} toneMapped={false} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.1, 0.03, 8, 64]} />
          <meshBasicMaterial color={glow} toneMapped={false} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.05, 1.05, 0.05, 48]} />
          <meshStandardMaterial color="#05080f" metalness={1} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  )
}