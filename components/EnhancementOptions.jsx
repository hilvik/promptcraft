'use client'

import { useState } from 'react'
import { Info, Settings2 } from 'lucide-react'
import { enhancementModes, enhancementTechniques } from '@/config/prompts'

export default function EnhancementOptions({ options, onChange }) {
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleModeChange = (mode) => {
    onChange({ ...options, mode })
  }

  const handleTechniqueToggle = (technique) => {
    const techniques = options.techniques || []
    const updated = techniques.includes(technique)
      ? techniques.filter(t => t !== technique)
      : [...techniques, technique]
    onChange({ ...options, techniques: updated })
  }

  const handleTemperatureChange = (e) => {
    onChange({ ...options, temperature: parseFloat(e.target.value) })
  }

  return (
    <div className="space-y-4">
      <div className="card-dark rounded-lg p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold gradient-text">Enhancement Mode</h3>
            <Info className="h-4 w-4" style={{ color: '#666' }} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {Object.values(enhancementModes).map((mode) => (
              <label
                key={mode.id}
                className="flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all"
                style={{
                  background: options.mode === mode.id ? 'rgba(102, 126, 234, 0.2)' : '#111',
                  border: `1px solid ${options.mode === mode.id ? '#667eea' : '#333'}`,
                  color: options.mode === mode.id ? '#fff' : '#999'
                }}
              >
                <input
                  type="radio"
                  value={mode.id}
                  checked={options.mode === mode.id}
                  onChange={() => handleModeChange(mode.id)}
                  className="sr-only"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span>{mode.icon}</span>
                    <span className="font-medium">{mode.name}</span>
                  </div>
                  <p className="text-xs mt-1" style={{ color: '#666' }}>{mode.description}</p>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="card-dark rounded-lg p-6">
        <div className="space-y-4">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center justify-between w-full text-left"
          >
            <h3 className="text-lg font-semibold gradient-text">Advanced Settings</h3>
            <Settings2 
              className="h-4 w-4 transition-transform"
              style={{ 
                color: '#666',
                transform: showAdvanced ? 'rotate(90deg)' : 'rotate(0deg)'
              }} 
            />
          </button>

          {showAdvanced && (
            <div className="space-y-6 pt-4">
              <div className="space-y-4">
                <label style={{ color: '#999' }}>Enhancement Techniques</label>
                {Object.values(enhancementTechniques).map((technique) => (
                  <div key={technique.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{ color: '#ccc' }}>{technique.name}</p>
                      <p className="text-xs" style={{ color: '#666' }}>{technique.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={options.techniques?.includes(technique.id)}
                        onChange={() => handleTechniqueToggle(technique.id)}
                        className="sr-only"
                      />
                      <div className={`w-11 h-6 rounded-full transition-colors ${
                        options.techniques?.includes(technique.id) 
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600' 
                          : 'bg-gray-700'
                      }`}>
                        <div className={`h-5 w-5 bg-white rounded-full transition-transform ${
                          options.techniques?.includes(technique.id) 
                            ? 'translate-x-6' 
                            : 'translate-x-0.5'
                        } mt-0.5`} />
                      </div>
                    </label>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label style={{ color: '#999' }}>Creativity Level</label>
                  <span className="text-sm gradient-text">{options.temperature || 0.7}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={options.temperature || 0.7}
                  onChange={handleTemperatureChange}
                  className="w-full"
                  style={{ background: '#333' }}
                />
                <div className="flex justify-between text-xs" style={{ color: '#666' }}>
                  <span>Focused</span>
                  <span>Balanced</span>
                  <span>Creative</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}