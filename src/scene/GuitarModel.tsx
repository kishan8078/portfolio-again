type V3 = [number, number, number]

export default function GuitarModel({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }: { position?: V3; rotation?: V3; scale?: number }) {
  const wood = { color: '#c8742a', emissive: '#ff7a00', emissiveIntensity: 0.15, flatShading: true } as const
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1, 1, 0.3, 24]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      <mesh position={[0, 1.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.75, 0.75, 0.3, 24]} />
        <meshStandardMaterial {...wood} />
      </mesh>
      <mesh position={[0, 0.5, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.05, 16]} />
        <meshStandardMaterial color="#1a0f08" />
      </mesh>
      <mesh position={[0, 2.8, 0]}>
        <boxGeometry args={[0.2, 3.2, 0.12]} />
        <meshStandardMaterial color="#3a2412" />
      </mesh>
      <mesh position={[0, 4.6, 0]}>
        <boxGeometry args={[0.35, 0.6, 0.12]} />
        <meshStandardMaterial color="#3a2412" />
      </mesh>
    </group>
  )
}