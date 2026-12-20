export default function Sun({ position, color, size }: { position: [number, number, number]; color: string; size: number }) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[size, 32, 32]} />
        <meshBasicMaterial color={color} fog={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[size * 1.6, 32, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.18} depthWrite={false} fog={false} />
      </mesh>
    </group>
  )
}