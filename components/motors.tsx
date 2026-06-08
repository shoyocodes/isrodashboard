'use client'

import { useState } from 'react'

const motors = [
  { id: 'TL', name: 'Top Left', position: '↖' },
  { id: 'TR', name: 'Top Right', position: '↗' },
  { id: 'BL', name: 'Bottom Left', position: '↙' },
  { id: 'BR', name: 'Bottom Right', position: '↘' },
]

export function Motors() {
  const [motorValues, setMotorValues] = useState({
    TL: 1500, TR: 1500, BL: 1500, BR: 1500,
  })
  const [allMotorsValue, setAllMotorsValue] = useState(1500)

  const updateMotor = (id: string, value: number) => {
    setMotorValues({ ...motorValues, [id]: value })
  }

  const updateAllMotors = (value: number) => {
    setAllMotorsValue(value)
    setMotorValues({ TL: value, TR: value, BL: value, BR: value })
  }

  return (
    <div className="space-y-6">
      {/* ESC Calibration */}
      <div className="border border-border rounded-sm bg-card p-4">
        <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">ESC Calibration</h3>
        <p className="text-xs text-muted-foreground font-mono mb-3">Calibrate all ESCs simultaneously — required once per ESC or after firmware flash</p>
        <button className="w-full bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-4 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
          ► Start ESC Calibration
        </button>
      </div>

      {/* Individual Motor Control */}
      <div className="border border-border rounded-sm bg-card p-4">
        <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Individual Motor Control</h3>
        
        {/* Motor Grid 2x2 */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {motors.map((motor) => (
            <div key={motor.id} className="border border-border rounded-sm p-4 bg-secondary/30">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-mono text-foreground font-semibold">{motor.position} {motor.name}</p>
              </div>
              
              <div className="space-y-3">
                {/* Slider 1 */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-mono text-muted-foreground">PWM</span>
                    <span className="text-xs font-mono text-foreground font-semibold">{motorValues[motor.id as keyof typeof motorValues]}</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="2000"
                    step="1"
                    value={motorValues[motor.id as keyof typeof motorValues]}
                    onChange={(e) => updateMotor(motor.id, parseInt(e.target.value))}
                    className="w-full h-1 bg-border rounded appearance-none cursor-pointer accent-foreground"
                  />
                </div>

                {/* Slider 2 - Speed percentage */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-mono text-muted-foreground">Speed</span>
                    <span className="text-xs font-mono text-foreground font-semibold">{((motorValues[motor.id as keyof typeof motorValues] - 1000) / 1000 * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={(motorValues[motor.id as keyof typeof motorValues] - 1000) / 10}
                    onChange={(e) => updateMotor(motor.id, 1000 + parseInt(e.target.value) * 10)}
                    className="w-full h-1 bg-border rounded appearance-none cursor-pointer accent-foreground"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All Motors Simultaneously */}
        <div className="border border-border rounded-sm p-4 bg-secondary/30 mb-4">
          <p className="text-xs font-mono text-foreground font-semibold mb-4">ALL MOTORS SIMULTANEOUSLY</p>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs text-muted-foreground font-mono">PWM</label>
                <span className="text-xs font-mono text-foreground">{allMotorsValue} µs</span>
              </div>
              <input
                type="range"
                min="1000"
                max="2000"
                step="1"
                value={allMotorsValue}
                onChange={(e) => updateAllMotors(parseInt(e.target.value))}
                className="w-full h-1 bg-border rounded appearance-none cursor-pointer accent-foreground"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs text-muted-foreground font-mono">Speed</label>
                <span className="text-xs font-mono text-foreground">{((allMotorsValue - 1000) / 1000 * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={(allMotorsValue - 1000) / 10}
                onChange={(e) => updateAllMotors(1000 + parseInt(e.target.value) * 10)}
                className="w-full h-1 bg-border rounded appearance-none cursor-pointer accent-foreground"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-3">
          <button className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-3 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
            ► All Forward
          </button>
          <button className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-3 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
            ◄ All Reverse
          </button>
          <button className="bg-red-900 border border-red-700 text-foreground hover:bg-red-800 py-2 px-3 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
            ⊡ Stop All
          </button>
        </div>
      </div>
    </div>
  )
}
