'use client'

import { useState } from 'react'

export function MainDashboard() {
  const [orientation, setOrientation] = useState({ roll: 0, pitch: 0, yaw: 0 })
  const [manualControl, setManualControl] = useState({ thrust: 50 })

  const handleControl = (direction: string) => {
    console.log(`[v0] Control: ${direction}`)
  }

  return (
    <div className="space-y-6">
      {/* Top Bar with Connect/Disconnect */}
      <div className="flex justify-end gap-2">
        <button className="px-4 py-2 bg-secondary border border-border text-foreground hover:bg-secondary/80 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
          ◉ Connect
        </button>
        <button className="px-4 py-2 bg-secondary border border-border text-foreground hover:bg-secondary/80 rounded-sm text-xs font-mono uppercase font-semibold transition-colors">
          ◉ Disconnect
        </button>
      </div>

      {/* Top Row: 3D Visualizer and Manual Control */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 3D Attitude Visualizer */}
        <div className="border border-border rounded-sm bg-card p-3">
          <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">3D Attitude Visualizer</h3>
          <div className="bg-secondary/30 border border-border rounded-sm h-32 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-3">🚁</div>
              <p className="text-xs text-muted-foreground font-mono mb-2">Drone Image</p>
              <p className="text-xs text-muted-foreground font-mono">R:{orientation.roll.toFixed(0)}°</p>
              <p className="text-xs text-muted-foreground font-mono">P:{orientation.pitch.toFixed(0)}°</p>
              <p className="text-xs text-muted-foreground font-mono">Y:{orientation.yaw.toFixed(0)}°</p>
            </div>
          </div>
        </div>

        {/* Manual Control */}
        <div className="border border-border rounded-sm bg-card p-3">
          <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Manual Control</h3>
          
          {/* Speed Slider */}
          <div className="mb-2">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs text-muted-foreground font-mono">Speed</label>
              <span className="text-xs font-mono text-foreground">{manualControl.thrust}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={manualControl.thrust}
              onChange={(e) => setManualControl({ ...manualControl, thrust: parseInt(e.target.value) })}
              className="w-full h-1 bg-border rounded appearance-none cursor-pointer accent-foreground"
            />
          </div>

          {/* Control Buttons */}
          <div className="grid grid-cols-3 gap-2">
            {/* UP */}
            <div />
            <button
              onClick={() => handleControl('UP')}
              className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-2 rounded-sm text-xs font-mono uppercase font-semibold transition-colors"
            >
              ↑ UP
            </button>
            <div />
            
            {/* FWD row */}
            <div />
            <button
              onClick={() => handleControl('FWD')}
              className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-2 rounded-sm text-xs font-mono uppercase font-semibold transition-colors"
            >
              ↗ FWD
            </button>
            <div />

            {/* STOP row: YAW L - STOP - YAW R */}
            <button
              onClick={() => handleControl('YAW_LEFT')}
              className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-2 rounded-sm text-xs font-mono uppercase font-semibold transition-colors"
            >
              ← YAW L
            </button>
            <button
              onClick={() => handleControl('STOP')}
              className="bg-red-900 border border-red-700 text-foreground hover:bg-red-800 py-2 px-2 rounded-sm text-xs font-mono uppercase font-semibold transition-colors"
            >
              ⊡ STOP
            </button>
            <button
              onClick={() => handleControl('YAW_RIGHT')}
              className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-2 rounded-sm text-xs font-mono uppercase font-semibold transition-colors"
            >
              YAW R →
            </button>

            {/* BACK row */}
            <div />
            <button
              onClick={() => handleControl('BACK')}
              className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-2 rounded-sm text-xs font-mono uppercase font-semibold transition-colors"
            >
              ↙ BACK
            </button>
            <div />

            {/* DOWN */}
            <div />
            <button
              onClick={() => handleControl('DOWN')}
              className="bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-2 rounded-sm text-xs font-mono uppercase font-semibold transition-colors"
            >
              ↓ DOWN
            </button>
            <div />
          </div>
        </div>
      </div>

      {/* Bottom Row: Horizon, Live Orientation, and Live RPY Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Horizon Compass */}
        <div className="border border-border rounded-sm bg-card p-3">
          <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Horizon</h3>
          <div className="bg-secondary/30 border border-border rounded-sm h-32 flex items-center justify-center relative overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="1" className="text-muted-foreground" />
              <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="2" className="text-foreground" />
              <line x1="85" y1="70" x2="115" y2="70" stroke="currentColor" strokeWidth="1" className="text-border" />
              <line x1="85" y1="130" x2="115" y2="130" stroke="currentColor" strokeWidth="1" className="text-border" />
              <circle cx="100" cy="100" r="3" fill="currentColor" className="text-foreground" />
              <text x="100" y="25" textAnchor="middle" fontSize="12" className="fill-muted-foreground">N</text>
              <text x="175" y="105" textAnchor="middle" fontSize="12" className="fill-muted-foreground">E</text>
              <text x="100" y="180" textAnchor="middle" fontSize="12" className="fill-muted-foreground">S</text>
              <text x="25" y="105" textAnchor="middle" fontSize="12" className="fill-muted-foreground">W</text>
            </svg>
          </div>
        </div>

        {/* Live Orientation */}
        <div className="border border-border rounded-sm bg-card p-3">
          <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Live Orientation</h3>
          <div className="space-y-1">
            <div>
              <p className="text-xs text-muted-foreground font-mono">Roll</p>
              <p className="text-sm font-mono text-foreground font-semibold">+{orientation.roll.toFixed(2)}°</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-mono">Pitch</p>
              <p className="text-sm font-mono text-foreground font-semibold">+{orientation.pitch.toFixed(2)}°</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-mono">Yaw</p>
              <p className="text-sm font-mono text-foreground font-semibold">+{orientation.yaw.toFixed(2)}°</p>
            </div>
          </div>
        </div>

        {/* Live RPY Graph */}
        <div className="border border-border rounded-sm bg-card p-3">
          <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Live RPY Graph</h3>
          <div className="bg-secondary/30 border border-border rounded-sm h-32 relative overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet">
              {/* Grid lines */}
              {[0, 40, 80, 120, 160, 200].map((y) => (
                <line
                  key={`h-${y}`}
                  x1="0"
                  y1={y}
                  x2="300"
                  y2={y}
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-border"
                />
              ))}
              
              {/* Center line at 100 (50% of 200) */}
              <line x1="0" y1="100" x2="300" y2="100" stroke="currentColor" strokeWidth="1" className="text-border opacity-80" />
              
              {/* Roll - wavy line */}
              <polyline points="0,100 30,95 60,92 90,95 120,100 150,105 180,108 210,105 240,100 270,95 300,92" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" opacity="0.8" />
              
              {/* Pitch - diagonal line */}
              <polyline points="0,140 30,130 60,120 90,110 120,100 150,90 180,80 210,75 240,75 270,80 300,90" fill="none" stroke="currentColor" strokeWidth="2" className="text-foreground" />
              
              {/* Yaw - gradual curve */}
              <polyline points="0,120 30,115 60,110 90,108 120,107 150,107 180,108 210,110 240,115 270,122 300,130" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" opacity="0.5" />
            </svg>
            
            <div className="absolute bottom-2 left-3 text-xs space-y-1">
              <div className="flex items-center gap-1"><span className="inline-block w-2 h-0.5 bg-muted-foreground" />R</div>
              <div className="flex items-center gap-1"><span className="inline-block w-2 h-0.5 bg-foreground" />P</div>
              <div className="flex items-center gap-1"><span className="inline-block w-2 h-0.5 bg-muted-foreground opacity-50" />Y</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
