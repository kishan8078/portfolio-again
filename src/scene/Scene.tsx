import { Canvas } from '@react-three/fiber'
import CameraRig from './CameraRig'
import Mood from './Mood'
import Clouds from './Clouds'
import Stage from './Stage'
import { FireLight } from './Campfire'

export default function Scene() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas camera={{ fov: 60, near: 0.1, far: 400, position: [0, 3, 12] }} dpr={[1, 1.5]}>
        <Mood />
        <Clouds />
        <Stage />
        <FireLight />
        <CameraRig />
      </Canvas>
    </div>
  )
}