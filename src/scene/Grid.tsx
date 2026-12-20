import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, ShaderMaterial } from 'three'

export default function Grid() {
  const material = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uTime: { value: 0 }, uColor: { value: new Color('#00e5ff') } },
        vertexShader: /* glsl */ `
          varying vec3 vWorld;
          void main() {
            vec4 w = modelMatrix * vec4(position, 1.0);
            vWorld = w.xyz;
            gl_Position = projectionMatrix * viewMatrix * w;
          }`,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          uniform vec3 uColor;
          varying vec3 vWorld;

          float grid(vec2 p, float size) {
            vec2 q = p / size;
            vec2 g = abs(fract(q - 0.5) - 0.5) / fwidth(q);
            return 1.0 - min(min(g.x, g.y), 1.0);
          }

          void main() {
            float g = grid(vWorld.xz, 2.0) * 0.8 + grid(vWorld.xz, 10.0) * 0.8;
            float dist = length(vWorld.xz - cameraPosition.xz);
            float fade = 1.0 - smoothstep(30.0, 140.0, dist);
            float pulse = 0.5 + 0.5 * sin(vWorld.z * 0.12 - uTime * 2.5);
            vec3 col = uColor * g * (1.0 + pulse * 2.5);
            gl_FragColor = vec4(col, g * fade);
          }`,
      }),
    []
  )

  useFrame((s) => {
    material.uniforms.uTime.value = s.clock.elapsedTime
  })

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -60]} material={material} frustumCulled={false}>
      <planeGeometry args={[400, 400]} />
    </mesh>
  )
}