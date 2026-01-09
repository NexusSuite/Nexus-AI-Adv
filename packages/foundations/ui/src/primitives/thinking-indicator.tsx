import { cn } from '@nexus/lib'

interface ThinkingIndicatorProps {
  className?: string
  dotClassName?: string
}

export function ThinkingIndicator({ className, dotClassName }: ThinkingIndicatorProps) {
  return (
    <div className={cn('flex items-center gap-1.5 text-muted-foreground', className)}>
      <span
        className={cn('w-1.5 h-1.5 rounded-full bg-current animate-bounce', dotClassName)}
        style={{ animationDelay: '0ms' }}
      />

      <span
        className={cn('w-1.5 h-1.5 rounded-full bg-current animate-bounce', dotClassName)}
        style={{ animationDelay: '150ms' }}
      />

      <span
        className={cn('w-1.5 h-1.5 rounded-full bg-current animate-bounce', dotClassName)}
        style={{ animationDelay: '300ms' }}
      />
    </div>
  )
}
