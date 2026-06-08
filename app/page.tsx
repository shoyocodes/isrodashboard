'use client'

import { useState } from 'react'
import { MainDashboard } from '@/components/main-dashboard'
import { PIDTuning } from '@/components/pid-tuning'
import { Motors } from '@/components/motors'
import { MissionPlanner } from '@/components/mission-planner'
import { Console } from '@/components/console'

type TabType = 'main' | 'pid' | 'motors' | 'mission' | 'console'

const TABS: { id: TabType; label: string }[] = [
  { id: 'main', label: 'Main Dashboard' },
  { id: 'pid', label: 'PID Tuning' },
  { id: 'motors', label: 'Motors' },
  { id: 'mission', label: 'Mission Planner' },
  { id: 'console', label: 'Console' },
]

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('main')

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start gap-4 mb-6">
          <img src="/mits-logo.png" alt="MITS Logo" className="w-24 h-auto" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">CODE</h1>
            <p className="text-lg md:text-xl font-semibold text-foreground">Muthoot Institute of Technology and Science</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-3 flex-wrap border-b border-border pb-4">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all ${
                activeTab === tab.id
                  ? 'text-foreground border-b-2 border-foreground -mb-4 pb-2'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="transition-all duration-300">
        {activeTab === 'main' && <MainDashboard />}
        {activeTab === 'pid' && <PIDTuning />}
        {activeTab === 'motors' && <Motors />}
        {activeTab === 'mission' && <MissionPlanner />}
        {activeTab === 'console' && <Console />}
      </div>
    </div>
  )
}
