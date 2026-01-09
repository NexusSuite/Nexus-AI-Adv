import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'

export function Tasks() {
  const tasks = [
    { id: 1, title: 'Refactor Navigation', status: 'completed', time: '2m ago' },
    { id: 2, title: 'Update Color Palette', status: 'completed', time: '15m ago' },
    { id: 3, title: 'Integrate Memory Panel', status: 'in-progress', time: 'Now' },
    { id: 4, title: 'Implement Chat Tabs', status: 'pending', time: 'Next' },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-foreground">Current Session Tasks</h3>
        <span className="text-xs text-muted-foreground">
          {tasks.filter((t) => t.status === 'completed').length}/{tasks.length} Done
        </span>
      </div>

      <div className="space-y-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={cn(
              'flex items-center gap-3 p-3 rounded-lg border text-sm transition-colors',
              task.status === 'in-progress'
                ? 'bg-primary/5 border-primary/20'
                : 'bg-card border-border hover:border-border/80'
            )}
          >
            {task.status === 'completed' ? (
              <Icons.CheckCircle2 size={16} className="text-primary shrink-0" />
            ) : task.status === 'in-progress' ? (
              <div className="relative flex items-center justify-center w-4 h-4 shrink-0">
                <div className="absolute inset-0 rounded-full border-2 border-primary opacity-20 animate-ping" />

                <Icons.Circle size={16} className="text-primary" />
              </div>
            ) : (
              <Icons.Circle size={16} className="text-muted-foreground/40 shrink-0" />
            )}

            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  'truncate font-medium',
                  task.status === 'completed'
                    ? 'text-muted-foreground line-through decoration-border'
                    : 'text-foreground'
                )}
              >
                {task.title}
              </p>
            </div>

            <div className="flex items-center gap-1 text-xs text-muted-foreground/60 tabular-nums shrink-0">
              <Icons.Clock size={12} />
              {task.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
