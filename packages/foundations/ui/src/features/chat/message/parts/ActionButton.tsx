import { useState, useEffect } from 'react'
import { Tooltip, TooltipContent, TooltipTrigger, Button, TooltipProvider } from '../../../../index'
import { cn } from '@nexus/lib'
import { Icons } from '@nexus/icons'

interface ActionButtonProps {
  icon: any
  label: string
  onClick?: () => void
  variant?: string
  showFeedback?: boolean
  className?: string
  iconClassName?: string
}

export const ActionButton = ({
  icon: Icon,
  label,
  onClick,
  variant = 'ghost',
  showFeedback = true,
  className,
  iconClassName,
}: ActionButtonProps) => {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [copied])

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              'h-7 w-7 transition-all rounded-lg',
              variant === 'destructive'
                ? 'text-muted-foreground/30 hover:text-destructive hover:bg-destructive/5'
                : copied
                  ? 'text-emerald-500 bg-emerald-500/10'
                  : 'text-muted-foreground/40 hover:text-primary hover:bg-primary/5',
              className
            )}
            onClick={(e) => {
              e.stopPropagation()
              onClick?.()
              if (showFeedback && label.toLowerCase().includes('copy')) setCopied(true)
            }}
          >
            {copied ? (
              <Icons.Check size={14} className={iconClassName} />
            ) : (
              <Icon size={14} className={iconClassName} />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent side="top" className="bg-slate-900 text-white border-white/10 text-[10px] font-bold px-2 py-1">
          {copied ? 'Copied!' : label}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
