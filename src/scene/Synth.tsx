import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { Color, ConeGeometry, EdgesGeometry, Group, InstancedMesh, Object3D, ShaderMaterial } from 'three'

const gridVert = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`
const gridFrag = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorld;
  float grid(vec2 p, float size) {
    vec2 q = p / size;
    vec2 g = abs(fract(q - 0.5) - 0.5) / fwidth(q);
    return 1.0 - min(min(g.x, g.y), 1.0);
  }
  void main() {
    float g = grid(vWorld.xz, 2.0) * 0.7 + grid(vWorld.xz, 10.0) * 0.9;
    float dist = length(vWorld.xz - cameraPosition.xz);
    float fade = 1.0 - smoothstep(30.0, 170.0, dist);
    float pulse = 0.5 + 0.5 * sin(vWorld.z * 0.12 - uTime * 2.5);
    vec3 c = mix(vec3(1.0, 0.2, 0.7), vec3(0.0, 0.9, 1.0), smoothstep(-20.0, -120.0, vWorld.z));
    gl_FragColor = vec4(c * g * (0.8 + pulse * 1.2), g * fade);
  }`

const sunMat = new ShaderMaterial({
  transparent: true,
  vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      float y = vUv.y;
      vec3 col = mix(vec3(1.0, 0.1, 0.55), vec3(1.0, 0.85, 0.2), y);
      float keep = step((0.6 - y) * 0.9, fract(y * 18.0));
      if (y < 0.6 && keep < 0.5) discard;
      gl_FragColor = vec4(col, 1.0);
    }`,
})

function NeonGrid() {
  const mat = useMemo(() => new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 } }, vertexShader: gridVert, fragmentShader: gridFrag }), [])
  useFrame((s) => { mat.uniforms.uTime.value = s.clock.elapsedTime })
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -60]}>
        <planeGeometry args={[400, 400]} />
        <meshBasicMaterial color="#0b0019" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -60]} material={mat} frustumCulled={false}>
        <planeGeometry args={[400, 400]} />
      </mesh>
    </>
  )
}

const coneGeo = new ConeGeometry(1, 1, 4)
const coneEdges = new EdgesGeometry(coneGeo)
const peaks: [number, number, number, number][] = [[-90, -110, 45, 24], [-60, -105, 38, 18], [-38, -112, 30, 28], [38, -112, 32, 22], [62, -106, 40, 26], [92, -110, 46, 20]]

function Mountains() {
  return (
    <>
      {peaks.map(([x, z, w, h], i) => (
        <group key={i} position={[x, h / 2, z]} rotation={[0, Math.PI / 4, 0]} scale={[w, h, w]}>
          <mesh geometry={coneGeo}>
            <meshStandardMaterial color="#1b0538" flatShading />
          </mesh>
          <lineSegments geometry={coneEdges}>
            <lineBasicMaterial color="#00e5ff" />
          </lineSegments>
        </group>
      ))}
    </>
  )
}

function Equalizer() {
  const PER = 28
  const N = PER * 2
  const ref = useRef<InstancedMesh>(null!)
  const dummy = useMemo(() => new Object3D(), [])

  useLayoutEffect(() => {
    const c = new Color()
    for (let i = 0; i < N; i++) ref.current.setColorAt(i, c.setHSL(0.9 - 0.4 * ((i % PER) / PER), 0.95, 0.58))
    ref.current.instanceColor!.needsUpdate = true
  }, [N])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    for (let i = 0; i < N; i++) {
      const side = i < PER ? -1 : 1
      const k = i % PER
      const h = 0.5 + (Math.sin(t * 3 + k * 0.6 + side) * 0.5 + 0.5) * (2 + 4 * (Math.sin(t * 1.1 + k * 0.3) * 0.5 + 0.5))
      dummy.position.set(side * 7.5, h / 2, 8 - k * 3.2)
      dummy.scale.set(1.2, h, 1.2)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    }
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false}>
      <boxGeometry />
      <meshBasicMaterial />
    </instancedMesh>
  )
}

function Vinyl() {
  const spin = useRef<Group>(null!)
  useFrame((_, dt) => { spin.current.rotation.y += dt * 1.6 })
  return (
    <Float speed={2} floatIntensity={1}>
      <group position={[0, 5.5, -18]} rotation={[Math.PI / 2 - 0.35, 0, 0]}>
        <group ref={spin}>
          <mesh>
            <cylinderGeometry args={[2.4, 2.4, 0.12, 48]} />
            <meshStandardMaterial color="#0b0b12" metalness={0.5} roughness={0.3} />
          </mesh>
          {[1.2, 1.6, 2.0].map((r) => (
            <mesh key={r} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.07, 0]}>
              <torusGeometry args={[r, 0.02, 6, 64]} />
              <meshBasicMaterial color="#3a3a66" />
            </mesh>
          ))}
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.8, 0.8, 0.06, 32]} />
            <meshBasicMaterial color="#ff3d81" />
          </mesh>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.08, 12]} />
            <meshBasicMaterial color="#0b0019" />
          </mesh>
        </group>
      </group>
    </Float>
  )
}

export default function Synth() {
  return (
    <group>
      <mesh position={[0, 16, -125]} material={sunMat}>
        <circleGeometry args={[22, 64]} />
      </mesh>
      <NeonGrid />
      <Mountains />
      <Equalizer />
      <Vinyl />
    </group>
  )
}