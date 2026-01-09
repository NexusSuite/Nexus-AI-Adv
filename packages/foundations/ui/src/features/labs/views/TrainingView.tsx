import { Icons } from '@nexus/icons'
import { Button, ScrollArea, Badge, Separator } from '../../../index'

const MOCK_RULES = [
  { id: 1, type: 'constraint', content: 'Never delete user files without explicit confirmation.', active: true },
  {
    id: 2,
    type: 'preference',
    content: 'Prefer functional programming patterns over class-based when possible.',
    active: true,
  },
  { id: 3, type: 'heuristic', content: 'If a file is > 500 lines, suggest splitting it.', active: false },
]

const MOCK_RECENT_DECISIONS = [
  { id: 1, action: 'Refactor Auth', reasoning: 'Code was duplicated in 3 places.', result: 'success', score: 0.95 },
  { id: 2, action: 'Delete Cache', reasoning: 'Cache seemed stale.', result: 'failure', score: 0.2 },
]

export function TrainingView() {
  return (
    <div className="h-full flex flex-col p-6 space-y-6 max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Icons.Brain className="text-primary h-6 w-6" />
            <h1 className="text-2xl font-bold tracking-tight">Brain Training Studio</h1>
          </div>
          <p className="text-muted-foreground">Shape the AI's behavior by defining rules and reinforcing decisions.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Icons.Brain className="mr-2 h-4 w-4" /> Run Training Cycle
          </Button>
          <Button>
            <Icons.Plus className="mr-2 h-4 w-4" /> Add Rule
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        {/* Rules & Constraints */}
        <div className="border rounded-xl bg-card flex flex-col overflow-hidden">
          <div className="p-4 border-b bg-muted/30 flex items-center justify-between">
            <h2 className="font-semibold flex items-center gap-2">
              Active Rules
              <Badge variant="secondary" className="text-xs">
                {MOCK_RULES.filter((r) => r.active).length}
              </Badge>
            </h2>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-3">
              {MOCK_RULES.map((rule) => (
                <div
                  key={rule.id}
                  className="p-3 border rounded-lg bg-background flex items-start gap-3 group hover:border-primary/50 transition-colors"
                >
                  <div
                    className={`mt-0.5 p-1 rounded-full ${rule.active ? 'bg-green-500/10 text-green-500' : 'bg-muted text-muted-foreground'}`}
                  >
                    {rule.active ? <Icons.CheckCircle size={14} /> : <Icons.XCircle size={14} />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
                        {rule.type}
                      </Badge>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <Icons.Trash2 size={12} />
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm font-medium leading-normal">{rule.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Reinforcement Learning */}
        <div className="border rounded-xl bg-card flex flex-col overflow-hidden">
          <div className="p-4 border-b bg-muted/30 flex items-center justify-between">
            <h2 className="font-semibold flex items-center gap-2">Decision Reinforcement</h2>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {MOCK_RECENT_DECISIONS.map((decision) => (
                <div key={decision.id} className="border-b last:border-0 pb-4 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{decision.action}</span>
                    <Badge
                      variant={decision.result === 'success' ? 'default' : 'destructive'}
                      className="uppercase text-[10px]"
                    >
                      {decision.result}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">"{decision.reasoning}"</p>

                  <div className="flex items-center gap-4 bg-muted/50 p-2 rounded-lg">
                    <div className="text-xs font-medium text-muted-foreground">Adjust Weight:</div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 w-7 text-green-500 hover:text-green-600 hover:bg-green-500/10"
                      >
                        <Icons.ThumbsUp size={14} />
                      </Button>
                      <span className="text-xs font-mono font-bold w-8 text-center">{decision.score}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 w-7 text-red-500 hover:text-red-600 hover:bg-red-500/10"
                      >
                        <Icons.ThumbsDown size={14} />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}
