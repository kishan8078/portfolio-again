import { Canvas } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'

export default function Scene() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 3, 3]} intensity={1.2} />
        <Stars radius={60} depth={40} count={2000} factor={3} fade />
        <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
          <mesh>
            <icosahedronGeometry args={[1.2, 1]} />
            <meshStandardMaterial color="#7c5cff" wireframe />
          </mesh>
        </Float>
      </Canvas>
    </div>
  )
}