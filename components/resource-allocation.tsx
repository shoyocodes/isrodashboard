import { Zap } from 'lucide-react'

export function ResourceAllocation() {
  const resources = [
    { name: 'Personnel', allocated: 147, total: 200, color: 'from-primary to-blue-500' },
    { name: 'Equipment', allocated: 89, total: 120, color: 'from-accent to-purple-500' },
    { name: 'Budget', allocated: 45, total: 100, color: 'from-yellow-500 to-orange-500' },
    { name: 'Computing Power', allocated: 78, total: 150, color: 'from-green-500 to-emerald-500' },
  ]

  return (
    <div className="border border-border bg-card rounded-lg p-6">
      <h2 className="text-xl font-bold text-foreground mb-6">Resource Allocation</h2>
      
      <div className="space-y-6">
        {resources.map((resource) => {
          const percentage = (resource.allocated / resource.total) * 100
          
          return (
            <div key={resource.name}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-foreground">{resource.name}</span>
                <span className="text-sm text-muted-foreground">
                  {resource.allocated} / {resource.total}
                </span>
              </div>
              
              <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${resource.color} transition-all`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-muted-foreground">{Math.round(percentage)}% utilized</span>
                {percentage > 80 && <Zap className="size-3.5 text-yellow-500" />}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
