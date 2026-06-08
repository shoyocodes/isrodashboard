import { LucideIcon } from 'lucide-react'
import { TrendIcon } from './trend-icon'

interface MetricCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  trend: string
  status: 'active' | 'success' | 'warning' | 'critical'
}

export function MetricCard({ icon: Icon, label, value, trend, status }: MetricCardProps) {
  const statusColors = {
    active: 'border-primary/30 bg-primary/5',
    success: 'border-accent/30 bg-accent/5',
    warning: 'border-yellow-500/30 bg-yellow-500/5',
    critical: 'border-destructive/30 bg-destructive/5',
  }

  const iconColors = {
    active: 'text-primary',
    success: 'text-accent',
    warning: 'text-yellow-500',
    critical: 'text-destructive',
  }

  return (
    <div className={`border rounded-lg p-6 transition-all hover:border-opacity-60 ${statusColors[status]}`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg bg-card/50 ${iconColors[status]}`}>
          <Icon className="size-6" />
        </div>
        <TrendIcon trend={trend} status={status} />
      </div>
      
      <p className="text-muted-foreground text-sm font-medium mb-1">{label}</p>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground mt-2">{trend}</p>
    </div>
  )
}
