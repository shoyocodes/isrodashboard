import { CheckCircle2, Circle, Clock } from 'lucide-react'

export function MissionTimeline() {
  const phases = [
    {
      id: 1,
      name: 'Pre-Launch Systems Check',
      status: 'completed',
      date: 'Mar 15 - Mar 28',
      progress: 100,
    },
    {
      id: 2,
      name: 'Launch Vehicle Assembly',
      status: 'completed',
      date: 'Mar 29 - Apr 12',
      progress: 100,
    },
    {
      id: 3,
      name: 'Orbital Insertion Phase',
      status: 'active',
      date: 'Apr 13 - Apr 25',
      progress: 68,
    },
    {
      id: 4,
      name: 'Lunar Landing Preparation',
      status: 'pending',
      date: 'Apr 26 - May 10',
      progress: 0,
    },
    {
      id: 5,
      name: 'Surface Operations',
      status: 'pending',
      date: 'May 11 - Jun 15',
      progress: 0,
    },
  ]

  return (
    <div className="border border-border bg-card rounded-lg p-6">
      <h2 className="text-xl font-bold text-foreground mb-6">Mission Timeline</h2>
      
      <div className="space-y-6">
        {phases.map((phase, idx) => (
          <div key={phase.id} className="relative">
            {/* Timeline line */}
            {idx !== phases.length - 1 && (
              <div className={`absolute left-6 top-12 w-0.5 h-16 ${
                phase.status === 'completed' ? 'bg-accent/50' : 'bg-border'
              }`} />
            )}

            {/* Timeline item */}
            <div className="flex gap-4">
              {/* Status icon */}
              <div className="flex-shrink-0 pt-1">
                {phase.status === 'completed' ? (
                  <div className="w-12 h-12 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center">
                    <CheckCircle2 className="size-6 text-accent" />
                  </div>
                ) : phase.status === 'active' ? (
                  <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center">
                    <Clock className="size-6 text-primary animate-pulse" />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-secondary border border-border flex items-center justify-center">
                    <Circle className="size-6 text-muted-foreground" />
                  </div>
                )}
              </div>

              {/* Phase details */}
              <div className="flex-1 pt-2">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{phase.name}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{phase.date}</p>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    phase.status === 'completed'
                      ? 'bg-accent/20 text-accent'
                      : phase.status === 'active'
                      ? 'bg-primary/20 text-primary'
                      : 'bg-secondary text-muted-foreground'
                  }`}>
                    {phase.status === 'completed' ? 'Completed' : phase.status === 'active' ? 'In Progress' : 'Pending'}
                  </span>
                </div>

                {/* Progress bar */}
                {phase.progress > 0 && (
                  <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent transition-all"
                      style={{ width: `${phase.progress}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
