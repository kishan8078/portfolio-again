import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { AmbientLight, Color, DirectionalLight, Fog, Group, MathUtils } from 'three'
import { scroll } from './store'
import { scenes } from './scenes'
import { cloudMat } from './Clouds'

const sky = new Color(scenes[0].sky)
const tmp = new Color()

export default function Mood() {
  const amb = useRef<AmbientLight>(null!)
  const sun = useRef<DirectionalLight>(null!)
  const stars = useRef<Group>(null!)

  useFrame(({ scene, camera }, dt) => {
    const m = scenes[scroll.scene]
    const k = 1 - Math.exp(-2.2 * dt)

    sky.lerp(tmp.set(m.sky), k)
    ;(scene.background as Color).copy(sky)
    const fog = scene.fog as Fog
    fog.color.copy(sky)
    fog.near = MathUtils.lerp(fog.near, m.fog[0], k)
    fog.far = MathUtils.lerp(fog.far, m.fog[1], k)

    cloudMat.color.lerp(tmp.set(m.cloud), k)
    amb.current.intensity = MathUtils.lerp(amb.current.intensity, m.amb, k)
    sun.current.intensity = MathUtils.lerp(sun.current.intensity, m.sun, k)
    sun.current.color.lerp(tmp.set(m.sunColor), k)

    const s = MathUtils.lerp(stars.current.scale.x, m.night ? 1 : 0, k)
    stars.current.scale.setScalar(Math.max(s, 0.0001))
    stars.current.visible = s > 0.02
    stars.current.position.copy(camera.position)
  })

  return (
    <>
      <color attach="background" args={[scenes[0].sky]} />
      <fog attach="fog" args={[scenes[0].sky, 40, 170]} />
      <ambientLight ref={amb} intensity={1.1} />
      <directionalLight ref={sun} position={[20, 40, 10]} intensity={1.2} />
      <group ref={stars}>
        <Stars radius={120} depth={40} count={1800} factor={4} fade />
      </group>
    </>
  )
}