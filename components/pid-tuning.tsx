'use client'

import { useState } from 'react'

interface PIDController {
  id: string
  name: string
  kp: number
  ki: number
  kd: number
}

export function PIDTuning() {
  const [controllers, setControllers] = useState<PIDController[]>([
    { id: '1', name: 'Pitch Control', kp: 2.5, ki: 0.8, kd: 1.2 },
    { id: '2', name: 'Roll Control', kp: 2.3, ki: 0.75, kd: 1.15 },
    { id: '3', name: 'Yaw Control', kp: 2.8, ki: 0.85, kd: 1.3 },
  ])

  const updateController = (id: string, field: string, value: number) => {
    setControllers(controllers.map(c =>
      c.id === id ? { ...c, [field]: value } : c
    ))
  }

  const resetController = (id: string) => {
    const defaults: Record<string, { kp: number; ki: number; kd: number }> = {
      '1': { kp: 2.5, ki: 0.8, kd: 1.2 },
      '2': { kp: 2.3, ki: 0.75, kd: 1.15 },
      '3': { kp: 2.8, ki: 0.85, kd: 1.3 },
    }
    const controller = controllers.find(c => c.id === id)
    if (controller && defaults[id]) {
      updateController(id, 'kp', defaults[id].kp)
      updateController(id, 'ki', defaults[id].ki)
      updateController(id, 'kd', defaults[id].kd)
    }
  }

  return (
    <div className="border border-border rounded-sm bg-card p-6">
      <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">PID Tuning</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {controllers.map((controller) => (
          <div key={controller.id} className="border border-border rounded-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">{controller.name}</h3>
              <button
                onClick={() => resetController(controller.id)}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                title="Reset to default"
              >
                ↻
              </button>
            </div>

            <div className="space-y-4">
              {/* K_p Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">K<sub>p</sub></label>
                  <span className="text-xs font-mono text-foreground">{controller.kp.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.1"
                  value={controller.kp}
                  onChange={(e) => updateController(controller.id, 'kp', parseFloat(e.target.value))}
                  className="w-full h-1 bg-border rounded appearance-none cursor-pointer accent-foreground"
                />
              </div>

              {/* K_i Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">K<sub>i</sub></label>
                  <span className="text-xs font-mono text-foreground">{controller.ki.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.05"
                  value={controller.ki}
                  onChange={(e) => updateController(controller.id, 'ki', parseFloat(e.target.value))}
                  className="w-full h-1 bg-border rounded appearance-none cursor-pointer accent-foreground"
                />
              </div>

              {/* K_d Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">K<sub>d</sub></label>
                  <span className="text-xs font-mono text-foreground">{controller.kd.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="3"
                  step="0.05"
                  value={controller.kd}
                  onChange={(e) => updateController(controller.id, 'kd', parseFloat(e.target.value))}
                  className="w-full h-1 bg-border rounded appearance-none cursor-pointer accent-foreground"
                />
              </div>
            </div>

            {/* Status Indicator */}
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Status: <span className="text-foreground font-semibold">TUNED</span></p>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex gap-3 flex-wrap">
        <button className="flex-1 bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-4 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
          ↑ Upload PID To AUV
        </button>
        <button className="flex-1 bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-4 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
          💾 Save Profile
        </button>
        <button className="flex-1 bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-4 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
          📂 Load Profile
        </button>
      </div>
    </div>
  )
}
