import { Icons } from '@nexus/icons'
import { Button, ScrollArea, Badge, Progress } from '../../../index'

export function InspectionView() {
  return (
    <div className="h-full flex flex-col p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Icons.Microscope className="text-primary h-6 w-6" />
            <h1 className="text-2xl font-bold tracking-tight">Self-Inspection</h1>
          </div>
          <p className="text-muted-foreground">
            The Brain analyzes its own recent performance to expose biases and weaknesses.
          </p>
        </div>
        <Button>
          <Icons.RefreshCw className="mr-2 h-4 w-4" /> Run Diagnostics
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-6 flex-1 min-h-0">
        {/* Health Score Card */}
        <div className="col-span-2 md:col-span-1 border rounded-xl bg-card p-6 flex flex-col gap-6">
          <div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
              Overall Reasoning Health
            </h3>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-5xl font-bold text-primary">87</span>
              <span className="text-xl text-muted-foreground mb-1">/100</span>
            </div>
            <Progress value={87} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">
              +2 points since last week. Reasoning consistency is improving.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold">92%</div>
              <div className="text-xs text-muted-foreground">Factuality</div>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">65%</div>
              <div className="text-xs text-muted-foreground">Creativity</div>
            </div>
          </div>
        </div>

        {/* Identified Issues */}
        <div className="col-span-2 md:col-span-1 border rounded-xl bg-card flex flex-col overflow-hidden">
          <div className="p-4 border-b bg-muted/30 flex items-center justify-between">
            <h3 className="font-semibold text-sm">Detected Patterns & Biases</h3>
            <Badge variant="destructive" className="text-[10px]">
              3 Issues
            </Badge>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {/* Issue 1 */}
              <div className="flex gap-3">
                <Icons.AlertTriangle className="text-yellow-500 shrink-0 h-5 w-5 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-medium">Over-reliance on "useEffect"</div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    In the last 5 React tasks, I suggested `useEffect` for state derivation instead of `useMemo` or
                    direct calculation. This is an anti-pattern.
                  </p>
                  <Button variant="link" size="sm" className="h-auto p-0 text-xs mt-1">
                    View Instances
                  </Button>
                </div>
              </div>
              {/* Issue 2 */}
              <div className="flex gap-3">
                <Icons.AlertTriangle className="text-yellow-500 shrink-0 h-5 w-5 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-medium">CSS Module Bias</div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Despite project using Tailwind, I hallucinated CSS modules in 2 responses. I need to reinforce the
                    "Tailwind Only" constraint.
                  </p>
                  <Button variant="link" size="sm" className="h-auto p-0 text-xs mt-1">
                    Review Memory
                  </Button>
                </div>
              </div>
              {/* Issue 3 */}
              <div className="flex gap-3">
                <Icons.CheckCircle2 className="text-green-500 shrink-0 h-5 w-5 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-medium">Improved Error Handling</div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    My error handling in backend routes has become more robust, catching 95% of simulated edge cases.
                  </p>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}
