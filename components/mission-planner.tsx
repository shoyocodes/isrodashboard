'use client'

import { useState } from 'react'

interface MissionStep {
  id: number
  action: string
  duration: number
  angle: number
  speed: number
}

const ACTION_OPTIONS = [
  'Move Forward',
  'Move Backward',
  'Move Left',
  'Move Right',
  'Rotate CW',
  'Rotate CCW',
  'Ascend',
  'Descend',
  'Hover',
  'Land',
]

const QUICK_PRESETS = [
  { name: 'Square Pattern', steps: 4 },
  { name: 'Circle Pattern', steps: 8 },
  { name: 'Figure 8', steps: 6 },
  { name: 'Hover 30s', steps: 1 },
]

export function MissionPlanner() {
  const [formData, setFormData] = useState({ action: 'Move Forward', duration: 400, angle: 0, speed: 50 })
  const [steps, setSteps] = useState<MissionStep[]>([])

  const addStep = () => {
    const newId = Math.max(...steps.map(s => s.id), 0) + 1
    setSteps([...steps, { 
      id: newId, 
      action: formData.action, 
      duration: formData.duration, 
      angle: formData.angle,
      speed: formData.speed 
    }])
    setFormData({ action: 'Move Forward', duration: 400, angle: 0, speed: 50 })
  }

  const moveStep = (index: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === steps.length - 1)) return
    const newSteps = [...steps]
    const temp = newSteps[index]
    newSteps[index] = newSteps[index + (direction === 'up' ? -1 : 1)]
    newSteps[index + (direction === 'up' ? -1 : 1)] = temp
    setSteps(newSteps)
  }

  const deleteStep = (id: number) => {
    setSteps(steps.filter(s => s.id !== id))
  }

  const clearAll = () => {
    setSteps([])
  }

  return (
    <div className="space-y-6">
      {/* Add Mission Step */}
      <div className="border border-border rounded-sm bg-card p-4">
        <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Add Mission Step</h3>
        
        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Action Dropdown */}
          <div>
            <label className="text-xs text-muted-foreground font-mono block mb-2">Action</label>
            <select
              value={formData.action}
              onChange={(e) => setFormData({ ...formData, action: e.target.value })}
              className="w-full bg-secondary border border-border rounded-sm px-3 py-2 text-xs text-foreground font-mono"
            >
              {ACTION_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Duration */}
          <div>
            <label className="text-xs text-muted-foreground font-mono block mb-2">Duration (ms)</label>
            <input
              type="number"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })}
              className="w-full bg-secondary border border-border rounded-sm px-3 py-2 text-xs text-foreground font-mono"
            />
          </div>

          {/* Angle */}
          <div>
            <label className="text-xs text-muted-foreground font-mono block mb-2">Angle (°)</label>
            <input
              type="number"
              value={formData.angle}
              onChange={(e) => setFormData({ ...formData, angle: parseInt(e.target.value) || 0 })}
              className="w-full bg-secondary border border-border rounded-sm px-3 py-2 text-xs text-foreground font-mono"
            />
          </div>

          {/* Speed */}
          <div>
            <label className="text-xs text-muted-foreground font-mono block mb-2">Speed (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={formData.speed}
              onChange={(e) => setFormData({ ...formData, speed: parseInt(e.target.value) || 0 })}
              className="w-full bg-secondary border border-border rounded-sm px-3 py-2 text-xs text-foreground font-mono"
            />
          </div>
        </div>

        <button
          onClick={addStep}
          className="w-full bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-4 rounded-sm text-xs font-mono uppercase font-semibold transition-colors"
        >
          + Add Step
        </button>
      </div>

      {/* Quick Presets */}
      <div className="border border-border rounded-sm bg-card p-4">
        <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Quick Presets</h3>
        <div className="grid grid-cols-2 gap-3">
          {QUICK_PRESETS.map(preset => (
            <button
              key={preset.name}
              className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-3 rounded-sm text-xs font-mono uppercase font-semibold transition-colors"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Mission Sequence */}
      <div className="border border-border rounded-sm bg-card p-4">
        <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Mission Sequence ({steps.length})</h3>
        
        <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
          {steps.length === 0 ? (
            <p className="text-xs text-muted-foreground font-mono text-center py-4">No steps added yet</p>
          ) : (
            steps.map((step, index) => (
              <div key={step.id} className="flex items-center justify-between bg-secondary/30 border border-border rounded-sm p-3">
                <div className="flex-1">
                  <p className="text-xs font-mono text-foreground font-semibold">{index + 1}. {step.action}</p>
                  <p className="text-xs text-muted-foreground font-mono">{step.duration}ms • {step.angle}° • {step.speed}%</p>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => moveStep(index, 'up')}
                    disabled={index === 0}
                    className="px-2 py-1 bg-secondary border border-border text-foreground hover:bg-secondary/80 disabled:opacity-50 rounded text-xs font-mono"
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => moveStep(index, 'down')}
                    disabled={index === steps.length - 1}
                    className="px-2 py-1 bg-secondary border border-border text-foreground hover:bg-secondary/80 disabled:opacity-50 rounded text-xs font-mono"
                  >
                    ↓
                  </button>
                  <button
                    onClick={() => deleteStep(step.id)}
                    className="px-2 py-1 bg-red-900 border border-red-700 text-foreground hover:bg-red-800 rounded text-xs font-mono"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="grid grid-cols-4 gap-2">
          <button className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-3 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
            ↑ Up
          </button>
          <button className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-3 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
            ↓ Down
          </button>
          <button className="bg-red-900 border border-red-700 text-foreground hover:bg-red-800 py-2 px-3 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
            ✕ Delete
          </button>
          <button onClick={clearAll} className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-3 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
            ⊡ Clear All
          </button>
        </div>
      </div>

      {/* Code Preview */}
      <div className="border border-border rounded-sm bg-card p-4">
        <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Generated Code</h3>
        <pre className="bg-secondary/30 border border-border rounded-sm p-3 text-xs text-foreground font-mono overflow-auto max-h-56 leading-relaxed">
{`async function missionSequence() {
  ${steps.length === 0 ? '// Add steps to generate code' : steps.map((s) => `await executeStep('${s.action}', ${s.duration}, ${s.angle}, ${s.speed});`).join('\n  ')}
}`}
        </pre>
      </div>
    </div>
  )
}
