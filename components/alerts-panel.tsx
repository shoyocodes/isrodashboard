import { AlertTriangle, AlertCircle, CheckCircle2 } from 'lucide-react'

export function AlertsPanel() {
  const alerts = [
    {
      id: 1,
      type: 'critical',
      title: 'Thruster Calibration',
      message: 'Delta-V margin below threshold',
      time: '2 hours ago',
    },
    {
      id: 2,
      type: 'warning',
      title: 'Weather Window Closing',
      message: 'Launch window reduced to 6 hours',
      time: '4 hours ago',
    },
    {
      id: 3,
      type: 'info',
      title: 'Resource Request Approved',
      message: 'Additional computing resources allocated',
      time: '6 hours ago',
    },
    {
      id: 4,
      type: 'success',
      title: 'System Check Complete',
      message: 'All primary systems nominal',
      time: '8 hours ago',
    },
  ]

  const getIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="size-5 text-destructive" />
      case 'warning':
        return <AlertCircle className="size-5 text-yellow-500" />
      case 'success':
        return <CheckCircle2 className="size-5 text-accent" />
      default:
        return <AlertCircle className="size-5 text-primary" />
    }
  }

  const getColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'bg-destructive/10 border-destructive/30'
      case 'warning':
        return 'bg-yellow-500/10 border-yellow-500/30'
      case 'success':
        return 'bg-accent/10 border-accent/30'
      default:
        return 'bg-primary/10 border-primary/30'
    }
  }

  return (
    <div className="border border-border bg-card rounded-lg p-6">
      <h2 className="text-xl font-bold text-foreground mb-6">System Alerts</h2>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {alerts.map((alert) => (
          <div key={alert.id} className={`border rounded-lg p-4 ${getColor(alert.type)}`}>
            <div className="flex gap-3">
              {getIcon(alert.type)}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm">{alert.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{alert.message}</p>
                <p className="text-xs text-muted-foreground/60 mt-2">{alert.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 px-4 py-2 border border-border bg-secondary/50 hover:bg-secondary text-foreground rounded-lg text-sm font-medium transition-colors">
        View All Alerts
      </button>
    </div>
  )
}
