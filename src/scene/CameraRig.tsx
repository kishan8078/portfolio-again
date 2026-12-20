import { useFrame } from '@react-three/fiber'
import { MathUtils, Vector3 } from 'three'
import { scroll } from './store'
import { scenes } from './scenes'

const look = new Vector3(...scenes[0].cam.look)
const tgt = new Vector3()
const lookTgt = new Vector3()

export default function CameraRig() {
  useFrame(({ camera, pointer }, dt) => {
    const { pos, look: l, drift } = scenes[scroll.scene].cam
    const k = scroll.local

    tgt.set(pos[0] + drift[0] * k + pointer.x * 0.8, pos[1] + drift[1] * k + pointer.y * 0.4, pos[2] + drift[2] * k)
    lookTgt.set(l[0], l[1], l[2])

    camera.position.x = MathUtils.damp(camera.position.x, tgt.x, 3, dt)
    camera.position.y = MathUtils.damp(camera.position.y, tgt.y, 3, dt)
    camera.position.z = MathUtils.damp(camera.position.z, tgt.z, 3, dt)
    look.x = MathUtils.damp(look.x, lookTgt.x, 3, dt)
    look.y = MathUtils.damp(look.y, lookTgt.y, 3, dt)
    look.z = MathUtils.damp(look.z, lookTgt.z, 3, dt)
    camera.lookAt(look)
  })
  return null
}