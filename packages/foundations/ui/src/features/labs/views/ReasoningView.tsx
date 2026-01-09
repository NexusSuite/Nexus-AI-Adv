import { Icons } from '@nexus/icons'
import { Button, ScrollArea, Badge } from '../../../index'
import { cn } from '@nexus/lib'

const MOCK_STEPS = [
  { id: 1, type: 'trigger', content: 'User says: "Refactor the login page"', score: 1.0 },
  { id: 2, type: 'analysis', content: 'Identifying scope: 3 files involved.', score: 0.9 },
  { id: 3, type: 'decision', content: 'Strategy: Split into smaller components.', score: 0.85, branches: 2 },
  { id: 4, type: 'action', content: 'Proposed: Create LoginForm.tsx', score: 0.95 },
]

export function ReasoningView() {
  return (
    <div className="h-full flex flex-col p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Icons.GitBranch className="text-primary h-6 w-6" />
            <h1 className="text-2xl font-bold tracking-tight">Reasoning Lab</h1>
          </div>
          <p className="text-muted-foreground">
            Trace the AI's thought process, branching logic, and confidence scores.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Load Scenario</Button>
          <Button>Replay</Button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-3 gap-6 min-h-0">
        {/* Tree Visualization (Simplified) */}
        <div className="col-span-2 border rounded-xl bg-card p-6 relative overflow-hidden flex items-center justify-center">
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, #888 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Simple Node Graph */}
          <div className="flex flex-col items-center gap-8 relative z-10">
            {MOCK_STEPS.map((step, i) => (
              <div key={step.id} className="flex flex-col items-center relative">
                {i > 0 && <div className="h-8 w-0.5 bg-border absolute -top-8" />}
                <div
                  className={cn(
                    'w-64 p-3 rounded-lg border shadow-sm flex flex-col gap-2 bg-background hover:border-primary/50 transition-colors cursor-pointer',
                    step.type === 'decision' ? 'border-blue-500/30 bg-blue-500/5' : ''
                  )}
                >
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[10px] uppercase">
                      {step.type}
                    </Badge>
                    <span className={cn('text-xs font-mono', step.score > 0.8 ? 'text-green-500' : 'text-yellow-500')}>
                      {Math.round(step.score * 100)}% Conf
                    </span>
                  </div>
                  <p className="text-xs font-medium">{step.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inspect Panel */}
        <div className="border rounded-xl bg-card flex flex-col">
          <div className="p-4 border-b">
            <h3 className="font-semibold flex items-center gap-2">
              <Icons.Activity size={16} />
              Step Analysis
            </h3>
          </div>
          <div className="p-4 space-y-4">
            <div>
              <label className="text-xs text-muted-foreground uppercase font-semibold">Current Value</label>
              <p className="text-sm font-medium mt-1">"Strategy: Split into smaller components."</p>
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase font-semibold">Alternatives Considered</label>
              <ul className="mt-2 space-y-2">
                <li className="text-xs p-2 rounded bg-muted/50 flex justify-between">
                  <span>Keep as monolithic file</span>
                  <span className="text-red-500">Rejected (Active Rule #3)</span>
                </li>
                <li className="text-xs p-2 rounded bg-muted/50 flex justify-between">
                  <span>Use Higher Order Component</span>
                  <span className="text-yellow-500">Score: 0.6</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t">
              <div className="flex items-center gap-2 text-amber-500 mb-2">
                <Icons.AlertCircle size={14} />
                <span className="text-xs font-medium">Potential Bias Detected</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Preference for small components is heavily weighted by user history.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
