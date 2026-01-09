import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { ContextItem } from '@nexus/types'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '../../../../index'

interface ContextChipProps {
  item: ContextItem
  onRemove: () => void
  onScrollTo?: (id: string) => void
  variant?: 'chip' | 'list'
}

function ContextIcon({ type, size = 12 }: { type: ContextItem['type']; size?: number }) {
  switch (type) {
    case 'ask':
      return <Icons.MessageSquareQuote size={size} />
    case 'reply':
      return <Icons.Reply size={size} />
    case 'chip':
      return <Icons.MousePointer2 size={size} />
    case 'share':
      return <Icons.Share2 size={size} />
    case 'image':
      return <Icons.Image size={size} />
    default:
      return <Icons.Info size={size} />
  }
}

export function ChatContextChip({ 
  item, 
  onRemove, 
  onScrollTo,
  variant = 'chip' 
}: ContextChipProps) {
  const isList = variant === 'list'
  
  const handleJump = () => {
    // 1. If it's a chat item and we have a scroll handler (Virtuoso)
    if ((item.type === 'reply' || item.type === 'ask') && onScrollTo) {
      onScrollTo(item.id)
      
      // Delay highlight until scroll finishes
      setTimeout(() => {
        const element = document.getElementById(`message-${item.id}`)
        if (element) {
          const highlightTarget = element.querySelector('.message-bubble-container') || element
          const highlightClasses = ['ring-1', 'ring-primary/40', 'bg-primary/5', 'transition-all', 'duration-300', 'z-50']
          highlightTarget.classList.add(...highlightClasses)
          setTimeout(() => highlightTarget.classList.remove(...highlightClasses), 1200)
        }
      }, 400)
      return
    }

    // 2. Direct DOM scroll for other items or fallback
    const elementId = (item.type === 'reply' || item.type === 'ask') 
      ? `message-${item.id}` 
      : `explorer-item-${item.id}`

    const element = document.getElementById(elementId)
    if (element) {
      const highlightTarget = (item.type === 'reply' || item.type === 'ask') 
        ? element.querySelector('.message-bubble-container') || element
        : element

      highlightTarget.scrollIntoView({ behavior: 'smooth', block: 'center' })
      
      const highlightClasses = ['ring-1', 'ring-primary/40', 'bg-primary/5', 'transition-all', 'duration-300', 'z-50']
      highlightTarget.classList.add(...highlightClasses)
      
      setTimeout(() => {
        highlightTarget.classList.remove(...highlightClasses)
      }, 1200)
    }
  }
  
  // Use actual timestamp if available, otherwise hide time for explorer items
  const displayTime = (item.type === 'reply' || item.type === 'ask') && item.timestamp
    ? new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : null

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div 
          onClick={handleJump}
          className={cn(
            "flex items-center justify-between group transition-all select-none cursor-pointer",
            isList 
              ? "px-2 py-1 rounded-lg bg-blue-500/5 hover:bg-blue-500/10 border border-transparent hover:border-blue-500/20" 
              : "gap-2 px-2 py-1 bg-blue-500/5 hover:bg-blue-500/10 border border-blue-500/20 rounded-lg shrink-0 max-w-[140px]"
          )}
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-4 h-4 aspect-square flex items-center justify-center text-blue-600/70">
              <ContextIcon type={item.type} size={11} />
            </div>
            <span className={cn(
              "text-[11px] font-medium truncate",
              "text-blue-900/80 dark:text-blue-100/80"
            )}>
              {item.text}
            </span>
          </div>
          
          <button
            onClick={(e) => {
              e.stopPropagation()
              onRemove()
            }}
            className={cn(
              "p-0.5 rounded-md transition-all opacity-0 group-hover:opacity-100",
              isList ? "text-blue-400/30 hover:text-destructive hover:bg-destructive/10" : "text-muted-foreground/40 hover:text-destructive hover:bg-destructive/10"
            )}
          >
            <Icons.X size={10} />
          </button>
        </div>
      </TooltipTrigger>
      <TooltipContent 
        side={isList ? "left" : "top"} 
        className="text-[10px] bg-background/95 backdrop-blur shadow-sm border border-border/40 text-foreground/80 p-2 rounded-lg min-w-[120px]"
      >
        <div className="flex flex-col gap-1 select-none">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <span className="font-bold uppercase tracking-tighter opacity-40">{item.type}</span>
              <span className="text-[9px] px-1 rounded bg-muted font-mono opacity-60">#{item.id.slice(-4)}</span>
            </div>
            {displayTime && (
              <span className="text-[8px] opacity-30 font-mono">
                {displayTime}
              </span>
            )}
          </div>
          <span className="font-medium leading-relaxed">{item.text}</span>
        </div>
      </TooltipContent>
    </Tooltip>
  )
}
