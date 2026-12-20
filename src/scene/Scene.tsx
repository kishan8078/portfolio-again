import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'
import CameraRig from './CameraRig'
import Grid from './Grid'
import Pillars from './Pillars'
import Streaks from './Streaks'
import Gate from './Gate'
import Disc from './Disc'

export default function Scene() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ fov: 55, near: 0.1, far: 400, position: [0, 2.2, 10] }}
        dpr={[1, 1.75]}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#02040a']} />
        <fog attach="fog" args={['#02040a', 30, 150]} />

        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 10, 5]} intensity={0.6} color="#7fdfff" />

        <Stars radius={150} depth={50} count={1500} factor={4} fade />
        <Grid />
        <Pillars />
        <Streaks />
        <Disc />

        {/* Portals between chapters. Orange brackets the music chapter */}
        <Gate z={-5} />
        <Gate z={-34} />
        <Gate z={-63} />
        <Gate z={-92} color="#ff6a00" />
        <Gate z={-121} color="#ff6a00" />

        <CameraRig />

        <EffectComposer multisampling={0}>
          <Bloom intensity={1.3} luminanceThreshold={1} luminanceSmoothing={0.2} mipmapBlur />
          <Vignette offset={0.3} darkness={0.7} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}