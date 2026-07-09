export interface TurntableConfig {
  id: string
  name: string
  description?: string
  turntableFolder: string       // e.g. "/turntable/building-day"
  framePrefix: string           // e.g. "frame_" → frame_001.jpg, frame_002.jpg...
  frameExtension: string        // "jpg" | "png" | "webp"
  totalFrames: number           // e.g. 36 (one every 10°)
  panoramas?: PanoramaConfig[]
  floorPlan?: string            // path to floor plan image
  theme?: 'light' | 'dark'
}

export interface PanoramaConfig {
  id: string
  label: string
  image: string                 // path to equirectangular 360° image
}

/**
 * CONFIGURATION
 * 
 * Folder structure expected:
 * 
 * public/
 * ├── turntable/
 * │   ├── building-day/        ← Daytime turntable frames
 * │   │   ├── frame_001.jpg
 * │   │   ├── frame_002.jpg
 * │   │   └── ... (36-72 frames)
 * │   └── building-night/      ← Nighttime turntable frames
 * │       ├── frame_001.jpg
 * │       └── ...
 * ├── panoramas/
 * │   ├── lobby.jpg            ← 360° equirectangular panorama
 * │   ├── floor10_view.jpg
 * │   └── penthouse.jpg
 * └── floorplans/
 *     ├── floor_1bed.jpg
 *     ├── floor_2bed.jpg
 *     └── floor_penthouse.jpg
 * 
 * FRAME NAMING:
 *   Use zero-padded numbers: frame_001.jpg, frame_002.jpg, etc.
 *   Frames should be captured going clockwise around the building.
 *   Recommended: 36 frames (every 10°) or 72 frames (every 5°) for smoother rotation.
 * 
 * PANORAMAS:
 *   Must be equirectangular 360° images (2:1 aspect ratio).
 *   Typical resolution: 4096x2048 or 8192x4096.
 */

const turntableConfigs: TurntableConfig[] = [
  {
    id: 'main-building',
    name: 'Main Tower',
    description: 'Drag left/right to rotate. Click panorama buttons to explore inside.',
    turntableFolder: '/turntable/building-day',
    framePrefix: 'frame-',
    frameExtension: 'png',
    totalFrames: 36,
    theme: 'dark',
    panoramas: [
      { id: 'lobby', label: 'Lobby', image: '/panoramas/lobby.jpg' },
      { id: 'floor10', label: 'Floor 10 View', image: '/panoramas/floor10_view.jpg' },
      { id: 'penthouse', label: 'Penthouse', image: '/panoramas/penthouse.jpg' },
    ],
    floorPlan: '/floorplans/floor_2bed.jpg'
  }
]

export default turntableConfigs
