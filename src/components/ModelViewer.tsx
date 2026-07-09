import { Canvas, useThree } from '@react-three/fiber'
import { useGLTF, Environment, Html, useProgress, ContactShadows } from '@react-three/drei'
import { Suspense, useRef, useEffect, useCallback } from 'react'
import * as THREE from 'three'
import type { ModelConfig } from '../config/models.config'
import { SUN_POSITIONS } from '../config/models.config'
import BurjKhalifa from './BurjKhalifa'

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

function DragOrbitCamera({ radius = 10, height = 5, target }: { radius?: number; height?: number; target?: [number, number, number] }) {
  const { camera, gl } = useThree()
  const angleRef = useRef(0)
  const isDragging = useRef(false)
  const lastX = useRef(0)
  const lookAt = target ?? [0, 3, 0]

  const updateCamera = useCallback(() => {
    camera.position.x = Math.sin(angleRef.current) * radius
    camera.position.z = Math.cos(angleRef.current) * radius
    camera.position.y = height
    camera.lookAt(lookAt[0], lookAt[1], lookAt[2])
  }, [camera, radius, height, lookAt])

  useEffect(() => {
    updateCamera()
  }, [updateCamera])

  useEffect(() => {
    const canvas = gl.domElement

    const onPointerDown = (e: PointerEvent) => {
      isDragging.current = true
      lastX.current = e.clientX
      canvas.style.cursor = 'grabbing'
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return
      const deltaX = e.clientX - lastX.current
      angleRef.current += deltaX * 0.005
      lastX.current = e.clientX
      updateCamera()
    }

    const onPointerUp = () => {
      isDragging.current = false
      canvas.style.cursor = 'grab'
    }

    const onTouchStart = (e: TouchEvent) => {
      isDragging.current = true
      lastX.current = e.touches[0].clientX
    }

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging.current) return
      const deltaX = e.touches[0].clientX - lastX.current
      angleRef.current += deltaX * 0.005
      lastX.current = e.touches[0].clientX
      updateCamera()
    }

    const onTouchEnd = () => {
      isDragging.current = false
    }

    canvas.style.cursor = 'grab'
    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointerleave', onPointerUp)
    canvas.addEventListener('touchstart', onTouchStart)
    canvas.addEventListener('touchmove', onTouchMove)
    canvas.addEventListener('touchend', onTouchEnd)

    return () => {
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointerleave', onPointerUp)
      canvas.removeEventListener('touchstart', onTouchStart)
      canvas.removeEventListener('touchmove', onTouchMove)
      canvas.removeEventListener('touchend', onTouchEnd)
    }
  }, [gl, updateCamera])

  return null
}

function SceneLighting({ config }: { config: ModelConfig }) {
  const sunKey = config.sunPosition ?? 'afternoon'
  const sun = SUN_POSITIONS[sunKey]

  return (
    <>
      <directionalLight position={sun.position} intensity={config.sunIntensity ?? 1.5} color={sun.color} />
      <ambientLight intensity={0.4} color="#87ceeb" />
      <hemisphereLight args={['#87ceeb', '#555555', 0.3]} />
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
        camera={{
          position: [0, 5, 10],
          fov: 50
        }}
      >
        <Suspense fallback={<Loader />}>
          <SceneLighting config={config} />

          {config.customEnvironment && (
            <Environment files={config.customEnvironment} background={true} />
          )}

          {config.proceduralModel === 'burj-khalifa' ? (
            <BurjKhalifa scale={config.scale ?? 1} />
          ) : (
            <Model url={config.file} scale={config.scale} />
          )}

          <ContactShadows
            position={[0, -0.2, 0]}
            opacity={0.4}
            scale={20}
            blur={2}
            far={12}
            color="#000000"
          />

          <DragOrbitCamera radius={12} height={5} target={[0, 3, 0]} />
        </Suspense>
      </Canvas>
    </div>
  )
}
