import { TrendingUp, TrendingDown } from 'lucide-react'

interface TrendIconProps {
  trend: string
  status: 'active' | 'success' | 'warning' | 'critical'
}

export function TrendIcon({ trend, status }: TrendIconProps) {
  const isPositive = trend.startsWith('+') || trend.toLowerCase().includes('on schedule') || trend.toLowerCase().includes('within')
  
  const colors = {
    active: isPositive ? 'text-accent' : 'text-destructive',
    success: 'text-accent',
    warning: 'text-yellow-500',
    critical: 'text-destructive',
  }

  return isPositive ? (
    <TrendingUp className={`size-5 ${colors[status]}`} />
  ) : (
    <TrendingDown className={`size-5 ${colors[status]}`} />
  )
}
