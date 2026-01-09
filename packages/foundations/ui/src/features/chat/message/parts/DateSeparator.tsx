import { cn } from '@nexus/lib'
import { memo } from 'react'

interface DateSeparatorProps {
  date: Date
  className?: string
  isFirst?: boolean
}

function DateSeparatorComponent({ date, className, isFirst }: DateSeparatorProps) {
  const formatDate = (date: Date) => {
    if (isFirst) return 'Origin of Conversation'

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    const target = new Date(date.getFullYear(), date.getMonth(), date.getDate())

    if (target.getTime() === today.getTime()) return 'Today'
    if (target.getTime() === yesterday.getTime()) return 'Yesterday'

    return target.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: target.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    })
  }

  return (
    <div className={cn('relative flex items-center justify-center gap-4 py-8 my-4', className)}>
      <div className="w-24 h-px bg-border/40" />
      <span className="shrink-0 text-[9px] uppercase font-black tracking-[0.2em] text-muted-foreground/40">
        {formatDate(date)}
      </span>
      <div className="w-24 h-px bg-border/40" />
    </div>
  )
}

export const DateSeparator = memo(DateSeparatorComponent)
