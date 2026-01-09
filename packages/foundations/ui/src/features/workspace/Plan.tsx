import { Icons } from '@nexus/icons'

export function Plan() {
  const steps = [
    {
      id: 1,
      title: 'Phase 1: Foundation',
      description: 'Setup core architecture and layout structure.',
      status: 'done',
    },
    {
      id: 2,
      title: 'Phase 2: UI Refinement',
      description: 'Implement new color system and panel components.',
      status: 'active',
    },
    {
      id: 3,
      title: 'Phase 3: Intelligence',
      description: 'Connect local LLM reasoning engine.',
      status: 'upcoming',
    },
  ]

  return (
    <div className="space-y-6">
      {steps.map((step, index) => (
        <div key={step.id} className="relative pl-6">
          {/* Vertical Line */}
          {index !== steps.length - 1 && (
            <div className="absolute left-[11px] top-6 bottom-[-24px] w-[2px] bg-border" />
          )}

          {/* Icon/Dot */}
          <div
            className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center bg-background z-10 ${
              step.status === 'active'
                ? 'border-primary text-primary'
                : step.status === 'done'
                  ? 'border-primary/50 text-primary/50'
                  : 'border-muted text-muted-foreground'
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full ${
                step.status === 'active'
                  ? 'bg-primary'
                  : step.status === 'done'
                    ? 'bg-primary/50'
                    : 'bg-muted-foreground/30'
              }`}
            />
          </div>

          <div className="space-y-1">
            <h4 className={`text-sm font-medium ${step.status === 'active' ? 'text-primary' : 'text-foreground'}`}>
              {step.title}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
          </div>
        </div>
      ))}

      <div className="rounded-md bg-muted/30 p-4 border border-border/50 mt-8">
        <div className="flex items-start gap-3">
          <Icons.Milestone className="w-5 h-5 text-primary mt-0.5" />
          <div className="space-y-1">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"> Current Focus</h5>
            <p className="text-sm font-medium">
              Refining the user interface and establishing consistent design patterns.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
