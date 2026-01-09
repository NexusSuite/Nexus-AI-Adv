import { Icons } from '@nexus/icons'
import { Button, ScrollArea, Badge, Separator } from '../../../index'
import { cn } from '@nexus/lib'
import { MOCK_SIMULATIONS } from '@nexus/data'

export function SimulationView() {
  const activeSim = MOCK_SIMULATIONS[1] // Debug API Latency

  return (
    <div className="h-full flex flex-col p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Icons.Play className="text-primary h-6 w-6" />
            <h1 className="text-2xl font-bold tracking-tight">Simulation Mode</h1>
          </div>
          <p className="text-muted-foreground">
            Run full architectural simulations without modifying the actual codebase.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Icons.RotateCcw className="mr-2 h-4 w-4" /> Reset
          </Button>
          <Button>
            <Icons.Plus className="mr-2 h-4 w-4" /> New Simulation
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Simulation List */}
        <div className="col-span-1 border rounded-xl bg-card flex flex-col overflow-hidden">
          <div className="p-4 border-b bg-muted/30">
            <h3 className="font-semibold text-sm">Recent Runs</h3>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-2">
              {MOCK_SIMULATIONS.map((sim) => (
                <div
                  key={sim.id}
                  className={cn(
                    'p-3 rounded-lg border cursor-pointer transition-colors',
                    sim.id === activeSim.id
                      ? 'bg-accent border-primary/50'
                      : 'bg-transparent text-muted-foreground hover:bg-accent/50'
                  )}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm text-foreground">{sim.name}</span>
                    <Badge
                      variant={sim.status === 'completed' ? 'secondary' : 'default'}
                      className="text-[10px] uppercase"
                    >
                      {sim.status}
                    </Badge>
                  </div>
                  <p className="text-xs line-clamp-1 opacity-80">{sim.scenario}</p>
                  <div className="mt-2 text-[10px] flex gap-2 opacity-70">
                    <span>{sim.steps} steps</span>
                    <span>•</span>
                    <span>{sim.successRate}% rate</span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Active Simulation Console */}
        <div className="col-span-2 border rounded-xl bg-card flex flex-col overflow-hidden shadow-sm">
          {/* Controls */}
          <div className="p-3 border-b flex items-center justify-between bg-black/5">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="font-mono text-sm font-medium">Running: {activeSim.name}</span>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" className="h-7 w-7">
                <Icons.Pause size={14} />
              </Button>
              <Button size="sm" variant="ghost" className="h-7 w-7 text-destructive">
                <Icons.TerminalSquare size={14} />
              </Button>
            </div>
          </div>

          {/* Terminal Output */}
          <div className="flex-1 bg-black p-4 font-mono text-xs text-green-500 overflow-y-auto space-y-2">
            <div className="opacity-50 text-gray-400">[10:00:01] Initializing virtual environment...</div>
            <div className="opacity-50 text-gray-400">[10:00:02] Loading project context (read-only)...</div>
            <div className="opacity-50 text-gray-400">[10:00:03] Scenario: "{activeSim.scenario}" start.</div>
            <div>&gt; Analyzing system logs for latency patterns...</div>
            <div>&gt; Detected bottleneck in 'UserAvatar' component render cycle.</div>
            <div>&gt; Simulating refactor: 'Memoize heavy computation'.</div>
            <div className="text-yellow-500">
              &gt; Warning: Potential side-effect in 'FriendList'. Checking dependencies...
            </div>
            <div>&gt; Dependency check passed.</div>
            <div className="flex items-center gap-2 mt-4 text-white">
              <div className="h-1 w-24 bg-gray-800 rounded overflow-hidden">
                <div className="h-full bg-green-500 w-[60%]" />
              </div>
              <span>60% Complete</span>
            </div>
          </div>

          {/* Results Preview */}
          <div className="p-4 bg-muted/30 border-t">
            <div className="flex gap-6">
              <div>
                <div className="text-[10px] uppercase text-muted-foreground font-semibold">Projected Impact</div>
                <div className="text-lg font-bold text-green-600">-120ms Latency</div>
              </div>
              <div>
                <div className="text-[10px] uppercase text-muted-foreground font-semibold">Risk Level</div>
                <div className="text-lg font-bold text-yellow-600">Low</div>
              </div>
              <div className="ml-auto">
                <Button size="sm" disabled>
                  Apply to Project
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
