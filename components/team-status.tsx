import { Users } from 'lucide-react'

export function TeamStatus() {
  const teams = [
    { name: 'Flight Operations', members: 32, status: 'active', color: 'bg-accent/20 border-accent/50 text-accent' },
    { name: 'Payload Integration', members: 28, status: 'active', color: 'bg-primary/20 border-primary/50 text-primary' },
    { name: 'Mission Planning', members: 19, status: 'standby', color: 'bg-yellow-500/20 border-yellow-500/50 text-yellow-500' },
    { name: 'Data Analysis', members: 24, status: 'active', color: 'bg-accent/20 border-accent/50 text-accent' },
    { name: 'Quality Assurance', members: 18, status: 'active', color: 'bg-primary/20 border-primary/50 text-primary' },
    { name: 'Safety & Compliance', members: 26, status: 'active', color: 'bg-accent/20 border-accent/50 text-accent' },
  ]

  return (
    <div className="border border-border bg-card rounded-lg p-6">
      <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
        <Users className="size-5 text-primary" />
        Team Status
      </h2>
      
      <div className="space-y-3">
        {teams.map((team) => (
          <div key={team.name} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg border border-border/50 hover:border-border transition-colors">
            <div>
              <p className="font-medium text-foreground text-sm">{team.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{team.members} members</p>
            </div>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${team.color}`}>
              {team.status === 'active' ? 'Active' : 'Standby'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
