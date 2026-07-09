import { useState, useRef, useCallback, useEffect } from 'react'
import type { TurntableConfig } from '../config/turntable.config'

interface TurntableViewerProps {
  config: TurntableConfig
}

function buildFramePath(config: TurntableConfig, frameIndex: number): string {
  return `${config.turntableFolder}/${config.framePrefix}${frameIndex}.${config.frameExtension}`
}

export default function TurntableViewer({ config }: TurntableViewerProps) {
  const [currentFrame, setCurrentFrame] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [loadedCount, setLoadedCount] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)
  const lastX = useRef(0)
  const accumulatedDelta = useRef(0)
  const imagesRef = useRef<HTMLImageElement[]>([])

  const pixelsPerFrame = 10

  // Preload all frames
  useEffect(() => {
    let loaded = 0
    const images: HTMLImageElement[] = []

    for (let i = 0; i < config.totalFrames; i++) {
      const img = new Image()
      img.src = buildFramePath(config, i)
      img.onload = () => {
        loaded++
        setLoadedCount(loaded)
        if (loaded === config.totalFrames) {
          setIsLoaded(true)
        }
      }
      img.onerror = () => {
        loaded++
        setLoadedCount(loaded)
        if (loaded === config.totalFrames) {
          setIsLoaded(true)
        }
      }
      images.push(img)
    }

    imagesRef.current = images
  }, [config])

  const updateFrame = useCallback((clientX: number) => {
    const deltaX = clientX - lastX.current
    accumulatedDelta.current += deltaX
    lastX.current = clientX

    const frameDelta = Math.floor(accumulatedDelta.current / pixelsPerFrame)
    if (frameDelta !== 0) {
      accumulatedDelta.current -= frameDelta * pixelsPerFrame
      setCurrentFrame(prev => {
        let next = (prev + frameDelta) % config.totalFrames
        if (next < 0) next += config.totalFrames
        return next
      })
    }
  }, [config.totalFrames])

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    isDragging.current = true
    lastX.current = e.clientX
    accumulatedDelta.current = 0
    e.currentTarget.setPointerCapture(e.pointerId)
  }, [])

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current) return
    updateFrame(e.clientX)
  }, [updateFrame])

  const handlePointerUp = useCallback(() => {
    isDragging.current = false
  }, [])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    isDragging.current = true
    lastX.current = e.touches[0].clientX
    accumulatedDelta.current = 0
  }, [])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging.current) return
    updateFrame(e.touches[0].clientX)
  }, [updateFrame])

  const handleTouchEnd = useCallback(() => {
    isDragging.current = false
  }, [])

  const isDark = config.theme === 'dark'

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '600px',
        borderRadius: '12px',
        overflow: 'hidden',
        position: 'relative',
        background: isDark ? '#0a0a0a' : '#f5f5f5',
        cursor: isDragging.current ? 'grabbing' : 'grab',
        userSelect: 'none',
        touchAction: 'none'
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Loading indicator */}
      {!isLoaded && (
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '12px',
          background: isDark ? '#0a0a0a' : '#f5f5f5',
          zIndex: 10
        }}>
          <div style={{
            width: '200px',
            height: '4px',
            background: isDark ? '#333' : '#ddd',
            borderRadius: '2px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${(loadedCount / config.totalFrames) * 100}%`,
              height: '100%',
              background: '#64ffda',
              transition: 'width 0.2s'
            }} />
          </div>
          <span style={{ color: isDark ? '#888' : '#666', fontSize: '14px' }}>
            Loading {loadedCount}/{config.totalFrames} frames...
          </span>
        </div>
      )}

      {/* Main turntable image */}
      <img
        src={buildFramePath(config, currentFrame)}
        alt={`${config.name} - angle ${currentFrame}`}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          pointerEvents: 'none',
          opacity: isLoaded ? 1 : 0
        }}
        draggable={false}
      />

      {/* Drag hint */}
      <div style={{
        position: 'absolute',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(0,0,0,0.6)',
        color: '#fff',
        padding: '8px 16px',
        borderRadius: '20px',
        fontSize: '13px',
        pointerEvents: 'none',
        opacity: 0.8
      }}>
        ← Drag to rotate →
      </div>

      {/* Frame counter */}
      <div style={{
        position: 'absolute',
        top: '16px',
        right: '16px',
        background: 'rgba(0,0,0,0.5)',
        color: '#fff',
        padding: '4px 10px',
        borderRadius: '12px',
        fontSize: '12px'
      }}>
        {currentFrame + 1} / {config.totalFrames}
      </div>
    </div>
  )
}
