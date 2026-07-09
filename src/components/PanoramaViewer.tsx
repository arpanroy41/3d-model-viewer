import { useState } from 'react'

interface PanoramaViewerProps {
  image: string
  onClose: () => void
}

export default function PanoramaViewer({ image, onClose }: PanoramaViewerProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 })

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true)
    setLastPos({ x: e.clientX, y: e.clientY })
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return
    const deltaX = e.clientX - lastPos.x
    const deltaY = e.clientY - lastPos.y
    setRotation(prev => ({
      x: Math.max(-85, Math.min(85, prev.x - deltaY * 0.3)),
      y: prev.y + deltaX * 0.3
    }))
    setLastPos({ x: e.clientX, y: e.clientY })
  }

  const handlePointerUp = () => setIsDragging(false)

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: '#000',
      cursor: isDragging ? 'grabbing' : 'grab'
    }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* 360 panorama using CSS perspective transform */}
      <div style={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        perspective: '600px'
      }}>
        <div style={{
          width: '400%',
          height: '200%',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: isDragging ? 'none' : 'transform 0.1s ease-out'
        }} />
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: 'none',
          background: 'rgba(255,255,255,0.15)',
          color: '#fff',
          fontSize: '20px',
          cursor: 'pointer',
          backdropFilter: 'blur(10px)'
        }}
      >
        ✕
      </button>

      {/* Drag hint */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(0,0,0,0.6)',
        color: '#fff',
        padding: '8px 16px',
        borderRadius: '20px',
        fontSize: '13px'
      }}>
        ← Drag to look around →
      </div>
    </div>
  )
}
