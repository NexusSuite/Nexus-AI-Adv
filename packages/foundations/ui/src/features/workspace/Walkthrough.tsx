import { Icons } from '@nexus/icons'
import { Button, Separator } from '../../index'
import { cn } from '@nexus/lib'

export function Walkthrough() {
  const report = {
    taskName: 'Refactor Authentication Flow',
    duration: '45s',
    filesChanged: 3,
    steps: [
      {
        id: 1,
        type: 'analysis',
        title: 'Component Analysis',
        detail: 'Identified dependency on legacy AuthProvider.',
        icon: Icons.Layers,
        color: 'text-blue-400',
        bg: 'bg-blue-400/10',
      },
      {
        id: 2,
        type: 'action',
        title: 'Updated Login Schema',
        detail: 'src/lib/validations/auth.ts',
        icon: Icons.FileCode,
        color: 'text-amber-400',
        bg: 'bg-amber-400/10',
      },
      {
        id: 3,
        type: 'action',
        title: 'Refactored Login Form',
        detail: 'src/components/auth/login-form.tsx',
        icon: Icons.FileCode,
        color: 'text-amber-400',
        bg: 'bg-amber-400/10',
      },
      {
        id: 4,
        type: 'verification',
        title: 'Verification Passed',
        detail: 'Ran test suite: 14/14 passed.',
        icon: Icons.Terminal,
        color: 'text-green-400',
        bg: 'bg-green-400/10',
      },
    ],
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-1 mb-4">
        <div className="rounded-lg bg-green-500/10 border border-green-500/20 p-4 flex flex-col gap-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <Icons.CheckCircle2 className="text-green-500 h-5 w-5" />
              <span className="font-semibold text-foreground">Task Completed</span>
            </div>
            <span className="text-xs font-mono text-muted-foreground bg-background/50 px-2 py-1 rounded">
              {report.duration}
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">{report.taskName}</p>
            <p className="text-xs text-muted-foreground">
              Successfully refactored visual components and updated logic.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-green-500/20">
            <div className="flex items-center gap-1.5">
              <Icons.Clock size={12} />
              <span>Just now</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Icons.FileCode size={12} />
              <span>{report.filesChanged} Files</span>
            </div>
          </div>
        </div>
      </div>

      <Separator className="mb-4" />

      <div className="flex-1 space-y-4 pr-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 px-1">
          Execution Visualizer
        </h3>

        <div className="relative space-y-6 pl-4 ml-2 border-l border-border/60">
          {report.steps.map((step) => {
            const Icon = step.icon
            return (
              <div key={step.id} className="relative group">
                <div
                  className={cn(
                    'absolute -left-[21px] top-0.5 h-3 w-3 rounded-full border-2 border-background ring-1 ring-border group-hover:ring-primary transition-all',
                    step.type === 'verification' ? 'bg-green-500' : 'bg-muted-foreground/30'
                  )}
                />

                <div className="flex items-start gap-3">
                  <div className={cn('p-2 rounded-md shrink-0 mt-[-2px]', step.bg)}>
                    <Icon size={14} className={step.color} />
                  </div>

                  <div className="space-y-1 min-w-0">
                    <p className="text-sm font-medium text-foreground leading-none">{step.title}</p>
                    <p className="text-xs text-muted-foreground font-mono truncate">{step.detail}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-auto pt-4 flex gap-2">
        <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90" size="sm">
          Commit Changes
        </Button>
        <Button variant="outline" size="sm">
          <Icons.Play size={14} className="mr-2" />
          Replay
        </Button>
      </div>
    </div>
  )
}
