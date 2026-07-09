import type { ModelConfig } from '../config/models.config'
import { SUN_POSITIONS } from '../config/models.config'

interface ControlPanelProps {
  config: ModelConfig
  onConfigChange: (updates: Partial<ModelConfig>) => void
}

const environments = ['studio', 'city', 'sunset', 'warehouse', 'forest', 'apartment', 'dawn', 'night', 'lobby'] as const

export default function ControlPanel({ config, onConfigChange }: ControlPanelProps) {
  return (
    <div style={{
      padding: '20px',
      background: '#16213e',
      borderRadius: '12px',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ fontSize: '12px', color: '#8892b0' }}>Sun Position</label>
        <select
          value={config.sunPosition ?? 'afternoon'}
          onChange={(e) => onConfigChange({ sunPosition: e.target.value as ModelConfig['sunPosition'] })}
          style={{
            padding: '8px 12px',
            borderRadius: '6px',
            border: '1px solid #2d3748',
            background: '#0f3460',
            color: '#fff',
            cursor: 'pointer'
          }}
        >
          {Object.entries(SUN_POSITIONS).map(([key, val]) => (
            <option key={key} value={key}>{val.label}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ fontSize: '12px', color: '#8892b0' }}>Environment</label>
        <select
          value={config.environment ?? 'studio'}
          onChange={(e) => onConfigChange({ environment: e.target.value as ModelConfig['environment'] })}
          style={{
            padding: '8px 12px',
            borderRadius: '6px',
            border: '1px solid #2d3748',
            background: '#0f3460',
            color: '#fff',
            cursor: 'pointer'
          }}
        >
          {environments.map(env => (
            <option key={env} value={env}>{env}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ fontSize: '12px', color: '#8892b0' }}>Scale: {config.scale?.toFixed(1)}</label>
        <input
          type="range"
          min="0.1"
          max="5"
          step="0.1"
          value={config.scale ?? 1}
          onChange={(e) => onConfigChange({ scale: parseFloat(e.target.value) })}
          style={{ width: '120px' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ fontSize: '12px', color: '#8892b0' }}>Rotation Speed: {config.rotationSpeed?.toFixed(1)}</label>
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={config.rotationSpeed ?? 1}
          onChange={(e) => onConfigChange({ rotationSpeed: parseFloat(e.target.value) })}
          style={{ width: '120px' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ fontSize: '12px', color: '#8892b0' }}>Auto Rotate</label>
        <button
          onClick={() => onConfigChange({ autoRotate: !config.autoRotate })}
          style={{
            padding: '8px 16px',
            borderRadius: '6px',
            border: 'none',
            background: config.autoRotate ? '#e94560' : '#2d3748',
            color: '#fff',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
        >
          {config.autoRotate ? 'ON' : 'OFF'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ fontSize: '12px', color: '#8892b0' }}>Sun Intensity: {config.sunIntensity?.toFixed(1)}</label>
        <input
          type="range"
          min="0"
          max="5"
          step="0.1"
          value={config.sunIntensity ?? 1.5}
          onChange={(e) => onConfigChange({ sunIntensity: parseFloat(e.target.value) })}
          style={{ width: '120px' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ fontSize: '12px', color: '#8892b0' }}>Background</label>
        <input
          type="color"
          value={config.backgroundColor ?? '#1a1a2e'}
          onChange={(e) => onConfigChange({ backgroundColor: e.target.value })}
          style={{
            width: '40px',
            height: '34px',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        />
      </div>
    </div>
  )
}
