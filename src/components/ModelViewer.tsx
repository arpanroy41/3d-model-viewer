import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, Environment, Html, useProgress, Sky, Cloud } from '@react-three/drei'
import { Suspense } from 'react'
import type { ModelConfig } from '../config/models.config'
import { SUN_POSITIONS } from '../config/models.config'

function Loader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div style={{
        color: '#fff',
        fontSize: '14px',
        background: 'rgba(0,0,0,0.7)',
        padding: '12px 24px',
        borderRadius: '8px'
      }}>
        Loading... {progress.toFixed(0)}%
      </div>
    </Html>
  )
}

function Model({ url, scale = 1 }: { url: string; scale?: number }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} scale={scale} />
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial color="#4a7c59" roughness={1} />
    </mesh>
  )
}

function NatureScene({ config }: { config: ModelConfig }) {
  const sunKey = config.sunPosition ?? 'afternoon'
  const sun = SUN_POSITIONS[sunKey]
  const sunPos = sun.position
  const sunColor = sun.color
  const useCustomEnv = !!config.customEnvironment
  const showBg = config.showEnvironmentBackground ?? true

  return (
    <>
      <directionalLight
        position={sunPos}
        intensity={config.sunIntensity ?? 1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        color={sunColor}
      />

      <ambientLight intensity={0.3} color="#87ceeb" />

      <hemisphereLight args={['#87ceeb', '#4a7c59', 0.4]} />

      {/* If custom HDR is set, use it as environment (and optionally as visible background) */}
      {useCustomEnv ? (
        <Environment files={config.customEnvironment!} background={showBg} />
      ) : (
        <>
          <Sky
            distance={450000}
            sunPosition={sunPos}
            turbidity={sunKey === 'noon' ? 4 : 8}
            rayleigh={sunKey.includes('dawn') || sunKey.includes('dusk') ? 4 : 2}
            mieCoefficient={0.005}
            mieDirectionalG={0.8}
          />

          <Cloud position={[-8, 6, -10]} speed={0.2} opacity={0.6} segments={20} />
          <Cloud position={[8, 7, -15]} speed={0.3} opacity={0.4} segments={15} />
          <Cloud position={[0, 8, -20]} speed={0.15} opacity={0.5} segments={25} />

          <Environment preset={config.environment ?? 'forest'} background={false} />
        </>
      )}

      {/* Only show ground plane when using procedural sky (no custom HDR) */}
      {!useCustomEnv && <Ground />}
    </>
  )
}

interface ModelViewerProps {
  config: ModelConfig
}

export default function ModelViewer({ config }: ModelViewerProps) {
  return (
    <div style={{
      width: '100%',
      height: '600px',
      borderRadius: '12px',
      overflow: 'hidden',
      background: config.backgroundColor ?? '#1a1a2e'
    }}>
      <Canvas
        shadows
        camera={{
          position: config.cameraPosition ?? [0, 2, 5],
          fov: 50
        }}
      >
        <Suspense fallback={<Loader />}>
          <NatureScene config={config} />
          <Model url={config.file} scale={config.scale} />
          <OrbitControls
            autoRotate={config.autoRotate ?? true}
            autoRotateSpeed={config.rotationSpeed ?? 1}
            enablePan={true}
            enableZoom={true}
            minDistance={1}
            maxDistance={30}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
