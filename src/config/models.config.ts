export interface ModelConfig {
  id: string
  name: string
  file: string
  thumbnail?: string
  environment?: 'studio' | 'city' | 'sunset' | 'warehouse' | 'forest' | 'apartment' | 'dawn' | 'night' | 'lobby'
  customEnvironment?: string
  showEnvironmentBackground?: boolean
  cameraPosition?: [number, number, number]
  autoRotate?: boolean
  rotationSpeed?: number
  scale?: number
  backgroundColor?: string
  description?: string
  sunIntensity?: number
  sunPosition?: 'dawn-east' | 'morning' | 'noon' | 'afternoon' | 'dusk-west' | 'golden-hour'
  proceduralModel?: 'burj-khalifa'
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
    id: 'burj-khalifa',
    name: 'Burj Khalifa',
    file: '',
    proceduralModel: 'burj-khalifa',
    environment: 'city',
    customEnvironment: '/environments/city.hdr',
    showEnvironmentBackground: true,
    cameraPosition: [8, 6, 12],
    autoRotate: true,
    rotationSpeed: 0.8,
    scale: 0.8,
    backgroundColor: '#1a1a2e',
    sunIntensity: 2,
    sunPosition: 'golden-hour',
    description: 'Burj Khalifa tower with urban city skyline. Rotate to see all sides!'
  },
  {
    id: 'demo-chair',
    name: 'Sheen Chair',
    file: '/models/shoe.glb',
    environment: 'city',
    customEnvironment: '/environments/city.hdr',
    showEnvironmentBackground: true,
    cameraPosition: [3, 2, 5],
    autoRotate: true,
    rotationSpeed: 1,
    scale: 1,
    backgroundColor: '#1a1a2e',
    sunIntensity: 1.5,
    sunPosition: 'afternoon',
    description: 'A 3D chair in an urban city environment with skyline horizon.'
  }
]

export default modelsConfig
