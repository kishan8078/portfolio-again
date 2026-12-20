import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CatmullRomCurve3, MathUtils, Vector3 } from 'three'
import { scroll } from './store'

// One point per chapter (6 chapters => 6 points, ~29 units apart)
const path = new CatmullRomCurve3([
  new Vector3(0, 2.2, 10),     // Hero
  new Vector3(1.5, 2.4, -19),  // Origin
  new Vector3(-1.5, 2.2, -48), // Toolbox
  new Vector3(1.5, 3.0, -77),  // Projects
  new Vector3(0, 2.0, -106),   // Studio
  new Vector3(0, 9.0, -135),   // Contact (rising up, pulling away)
])

const pos = new Vector3()
const look = new Vector3()
const tan = new Vector3()

export default function CameraRig() {
  const p = useRef(0)

  useFrame(({ camera, pointer }, dt) => {
    p.current = MathUtils.damp(p.current, scroll.progress, 4, dt)

    path.getPointAt(p.current, pos)
    path.getTangentAt(p.current, tan)
    look.copy(pos).addScaledVector(tan, 12)

    camera.position.set(pos.x + pointer.x * 0.6, pos.y + pointer.y * 0.3, pos.z)
    camera.lookAt(look)
  })

  return null
}