import { useState } from 'react'
import ModelViewer from './components/ModelViewer'
import ControlPanel from './components/ControlPanel'
import modelsConfig, { type ModelConfig } from './config/models.config'

function App() {
  const [activeConfig, setActiveConfig] = useState<ModelConfig>(modelsConfig[0])

  const handleConfigChange = (updates: Partial<ModelConfig>) => {
    setActiveConfig(prev => ({ ...prev, ...updates }))
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a192f',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h1 style={{
          color: '#ccd6f6',
          fontSize: '32px',
          marginBottom: '8px'
        }}>
          3D Model Viewer
        </h1>
        <p style={{ color: '#8892b0', marginBottom: '24px' }}>
          {activeConfig.description ?? 'Drop a .glb file in public/models/ and update the config'}
        </p>

        <ModelViewer config={activeConfig} key={activeConfig.file} />

        <div style={{ marginTop: '20px' }}>
          <ControlPanel config={activeConfig} onConfigChange={handleConfigChange} />
        </div>

        <div style={{
          marginTop: '32px',
          padding: '20px',
          background: '#16213e',
          borderRadius: '12px',
          color: '#8892b0',
          fontSize: '14px',
          lineHeight: '1.8'
        }}>
          <h3 style={{ color: '#ccd6f6', marginBottom: '8px' }}>How to use your own model:</h3>
          <ol style={{ paddingLeft: '20px' }}>
            <li>Get a <code>.glb</code> file (download from <a href="https://sketchfab.com" target="_blank" style={{ color: '#64ffda' }}>Sketchfab</a>, export from Blender, etc.)</li>
            <li>Drop it in <code>public/models/</code> folder</li>
            <li>Update <code>src/config/models.config.ts</code> with the filename</li>
            <li>Refresh the page</li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default App
