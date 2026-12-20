type V3 = [number, number, number]

export interface SceneMeta {
  id: string
  name: string
  part: 'career' | 'music'
  sky: string      // sky + fog color
  cloud: string    // cloud tint
  amb: number      // ambient light
  sun: number      // directional light
  sunColor: string
  fog: [number, number]
  night: boolean   // shows stars
  cam: { pos: V3; look: V3; drift: V3 } // drift = how far the camera moves while you scroll the scene
}

export const scenes: SceneMeta[] = [
  { id: 'village', name: 'Dawn Village', part: 'career', sky: '#ffb18a', cloud: '#ffffff', amb: 1.1, sun: 1.2, sunColor: '#fff1d6', fog: [40, 170], night: false,
    cam: { pos: [0, 2.8, 12], look: [0, 3.5, -30], drift: [0, 0.4, -14] } },
  { id: 'city', name: 'Neon City', part: 'career', sky: '#0a0d2a', cloud: '#6e78b8', amb: 0.6, sun: 0.5, sunColor: '#8aa4ff', fog: [30, 150], night: true,
    cam: { pos: [0, 3, 22], look: [0, 9, -40], drift: [0, 1, -26] } },
  { id: 'datacenter', name: 'Cloud Datacenter', part: 'career', sky: '#ff8f6b', cloud: '#ffd9c7', amb: 1.0, sun: 1.0, sunColor: '#ffd2a8', fog: [50, 200], night: false,
    cam: { pos: [0, 6, 16], look: [0, 4, -40], drift: [0, 1.5, -22] } },
  { id: 'campfire', name: 'Campfire', part: 'music', sky: '#0c1030', cloud: '#4b5594', amb: 0.35, sun: 0.35, sunColor: '#7f9cff', fog: [15, 110], night: true,
    cam: { pos: [0, 2.0, 7], look: [0, 1.8, -8], drift: [0.4, 0.1, -2.5] } },
  { id: 'synth', name: 'Synthwave Studio', part: 'music', sky: '#17002f', cloud: '#c05bd6', amb: 0.8, sun: 0.4, sunColor: '#ff5ec7', fog: [40, 230], night: true,
    cam: { pos: [0, 3.2, 18], look: [0, 6, -40], drift: [0, 0.6, -14] } },
  { id: 'sunrise', name: 'Sunrise', part: 'music', sky: '#ff9a76', cloud: '#fff0e0', amb: 1.0, sun: 1.1, sunColor: '#ffe2b0', fog: [60, 220], night: false,
    cam: { pos: [0, 3.5, 12], look: [0, 5, -60], drift: [0, 1.5, -4] } },
]