'use client'

import { useState, useEffect } from 'react'

interface LogEntry {
  id: number
  level: 'log' | 'warn' | 'error' | 'info'
  message: string
  timestamp: string
}

export function Console() {
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 1, level: 'info', message: 'System initialized', timestamp: '00:00:01' },
    { id: 2, level: 'log', message: 'Connected to drone', timestamp: '00:00:02' },
    { id: 3, level: 'log', message: 'Receiving telemetry data', timestamp: '00:00:03' },
  ])
  const [inputValue, setInputValue] = useState('')

  const addLog = (message: string, level: LogEntry['level'] = 'log') => {
    const now = new Date()
    const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`
    setLogs([...logs, { id: logs.length + 1, level, message, timestamp }])
  }

  const executeCommand = () => {
    if (!inputValue.trim()) return
    
    addLog(`> ${inputValue}`, 'log')
    
    // Simulate command execution
    if (inputValue.toLowerCase().includes('connect')) {
      setTimeout(() => addLog('Connected successfully', 'info'), 100)
    } else if (inputValue.toLowerCase().includes('status')) {
      setTimeout(() => addLog('Status: ONLINE | Altitude: 150m | Battery: 85%', 'info'), 100)
    } else if (inputValue.toLowerCase().includes('clear')) {
      setLogs([])
    } else {
      setTimeout(() => addLog('Command executed', 'log'), 100)
    }
    
    setInputValue('')
  }

  const clearConsole = () => {
    setLogs([])
  }

  const getLevelColor = (level: LogEntry['level']) => {
    switch (level) {
      case 'error': return 'text-red-500'
      case 'warn': return 'text-yellow-600'
      case 'info': return 'text-blue-400'
      default: return 'text-foreground'
    }
  }

  return (
    <div className="border border-border rounded-sm bg-card p-4">
      <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">Console</h3>
      
      {/* Console Output */}
      <div className="bg-secondary/50 border border-border rounded-sm p-3 mb-4 h-64 overflow-y-auto font-mono text-xs space-y-1">
        {logs.length === 0 ? (
          <p className="text-muted-foreground">Console is empty</p>
        ) : (
          logs.map(log => (
            <div key={log.id} className={getLevelColor(log.level)}>
              <span className="text-muted-foreground">[{log.timestamp}]</span> {log.message}
            </div>
          ))
        )}
      </div>

      {/* Input Section */}
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && executeCommand()}
          placeholder="Enter command..."
          className="flex-1 bg-secondary border border-border rounded-sm px-3 py-2 text-xs text-foreground font-mono placeholder-muted-foreground focus:outline-none focus:border-foreground"
        />
        <button
          onClick={executeCommand}
          className="bg-secondary border border-border text-foreground hover:bg-secondary/80 px-3 py-2 rounded-sm text-xs font-mono uppercase font-semibold transition-colors"
        >
          Execute
        </button>
      </div>

      {/* Clear Button */}
      <button
        onClick={clearConsole}
        className="w-full bg-secondary border border-border text-foreground hover:bg-secondary/80 py-2 px-4 rounded-sm text-xs font-mono uppercase font-semibold transition-colors"
      >
        ✕ Clear Console
      </button>
    </div>
  )
}
