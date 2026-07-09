export interface ModelConfig {
  id: string
  name: string
  file: string
  thumbnail?: string
  environment?: 'studio' | 'city' | 'sunset' | 'warehouse' | 'forest' | 'apartment' | 'dawn' | 'night' | 'lobby'
  customEnvironment?: string  // path to .hdr file in public/ folder (e.g. "/environments/meadow.hdr")
  showEnvironmentBackground?: boolean  // true = show HDR as visible sky, false = only for reflections
  cameraPosition?: [number, number, number]
  autoRotate?: boolean
  rotationSpeed?: number
  scale?: number
  backgroundColor?: string
  description?: string
  sunIntensity?: number
  sunPosition?: 'dawn-east' | 'morning' | 'noon' | 'afternoon' | 'dusk-west' | 'golden-hour'
}

export const SUN_POSITIONS: Record<string, { position: [number, number, number]; label: string; color: string }> = {
  'dawn-east': { position: [-10, 1, 0], label: 'Dawn (East)', color: '#ff7b54' },
  'morning': { position: [-6, 5, 2], label: 'Morning (East)', color: '#ffcf96' },
  'noon': { position: [0, 10, 0], label: 'Noon (Overhead)', color: '#ffffff' },
  'afternoon': { position: [6, 5, -2], label: 'Afternoon (West)', color: '#fff5e6' },
  'dusk-west': { position: [10, 1, 0], label: 'Dusk (West)', color: '#ff6b35' },
  'golden-hour': { position: [8, 2, 1], label: 'Golden Hour', color: '#ffa62f' },
}

const modelsConfig: ModelConfig[] = [
  {
    id: 'demo-chair',
    name: 'Sheen Chair',
    file: '/models/shoe.glb',
    environment: 'forest',
    customEnvironment: '/environments/meadow.hdr',
    showEnvironmentBackground: true,
    cameraPosition: [3, 2, 5],
    autoRotate: true,
    rotationSpeed: 1,
    scale: 1,
    backgroundColor: '#87ceeb',
    sunIntensity: 1.5,
    description: 'A 3D chair with a real HDR meadow environment. Try toggling the background!'
  }
]

export default modelsConfig
