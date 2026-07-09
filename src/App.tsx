import { useState } from 'react'
import TurntableViewer from './components/TurntableViewer'
import PanoramaViewer from './components/PanoramaViewer'
import turntableConfigs from './config/turntable.config'
import type { PanoramaConfig } from './config/turntable.config'

function App() {
  const [activeConfig] = useState(turntableConfigs[0])
  const [activePanorama, setActivePanorama] = useState<PanoramaConfig | null>(null)
  const [showFloorPlan, setShowFloorPlan] = useState(false)

  const isDark = activeConfig.theme === 'dark'

  return (
    <div style={{
      minHeight: '100vh',
      background: isDark ? '#0a0a0a' : '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Panorama fullscreen overlay */}
      {activePanorama && (
        <PanoramaViewer
          image={activePanorama.image}
          onClose={() => setActivePanorama(null)}
        />
      )}

      {/* Floor plan modal */}
      {showFloorPlan && activeConfig.floorPlan && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999,
          background: 'rgba(0,0,0,0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px'
        }}
          onClick={() => setShowFloorPlan(false)}
        >
          <img
            src={activeConfig.floorPlan}
            alt="Floor Plan"
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
              borderRadius: '12px'
            }}
          />
          <button
            onClick={() => setShowFloorPlan(false)}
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
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Main content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{
            color: isDark ? '#ffffff' : '#111',
            fontSize: '36px',
            fontWeight: '300',
            marginBottom: '8px',
            letterSpacing: '-0.5px'
          }}>
            {activeConfig.name}
          </h1>
          {activeConfig.description && (
            <p style={{ color: isDark ? '#666' : '#888', fontSize: '15px' }}>
              {activeConfig.description}
            </p>
          )}
        </div>

        {/* Turntable viewer */}
        <TurntableViewer config={activeConfig} />

        {/* Action buttons */}
        <div style={{
          display: 'flex',
          gap: '12px',
          marginTop: '20px',
          flexWrap: 'wrap'
        }}>
          {/* Panorama buttons */}
          {activeConfig.panoramas?.map(pano => (
            <button
              key={pano.id}
              onClick={() => setActivePanorama(pano)}
              style={{
                padding: '12px 20px',
                borderRadius: '8px',
                border: `1px solid ${isDark ? '#333' : '#ddd'}`,
                background: isDark ? '#1a1a1a' : '#fff',
                color: isDark ? '#fff' : '#111',
                cursor: 'pointer',
                fontSize: '14px',
                transition: 'all 0.2s'
              }}
            >
              🔭 {pano.label}
            </button>
          ))}

          {/* Floor plan button */}
          {activeConfig.floorPlan && (
            <button
              onClick={() => setShowFloorPlan(true)}
              style={{
                padding: '12px 20px',
                borderRadius: '8px',
                border: `1px solid ${isDark ? '#333' : '#ddd'}`,
                background: isDark ? '#1a1a1a' : '#fff',
                color: isDark ? '#fff' : '#111',
                cursor: 'pointer',
                fontSize: '14px',
                transition: 'all 0.2s'
              }}
            >
              📐 Floor Plan
            </button>
          )}
        </div>

        {/* Instructions */}
        <div style={{
          marginTop: '40px',
          padding: '24px',
          background: isDark ? '#111' : '#f9f9f9',
          borderRadius: '12px',
          border: `1px solid ${isDark ? '#222' : '#eee'}`,
          color: isDark ? '#888' : '#666',
          fontSize: '14px',
          lineHeight: '2'
        }}>
          <h3 style={{ color: isDark ? '#ccc' : '#333', marginBottom: '12px' }}>Setup Instructions</h3>
          <p><strong>1. Turntable frames</strong> — Place in <code>public/turntable/building-day/</code></p>
          <p style={{ paddingLeft: '20px' }}>Name them: <code>frame_001.jpg</code>, <code>frame_002.jpg</code>, ... <code>frame_036.jpg</code></p>
          <p style={{ paddingLeft: '20px' }}>Render 36 images (every 10°) going clockwise around the building</p>
          <p><strong>2. Panoramas</strong> — Place 360° equirectangular images in <code>public/panoramas/</code></p>
          <p style={{ paddingLeft: '20px' }}>Must be 2:1 ratio (e.g. 4096x2048)</p>
          <p><strong>3. Floor plans</strong> — Place in <code>public/floorplans/</code></p>
          <p><strong>4. Update config</strong> — Edit <code>src/config/turntable.config.ts</code> with your file paths</p>
        </div>
      </div>
    </div>
  )
}

export default App
