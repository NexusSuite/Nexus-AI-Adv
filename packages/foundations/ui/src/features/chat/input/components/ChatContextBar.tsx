import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { ContextItem } from '@nexus/types'
import { ChatContextChip } from './ChatContextChip'
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../../../../index'

interface ChatContextBarProps {
  items: ContextItem[]
  onRemoveItem: (id: string) => void
  onClearAll: () => void
  onAction?: (action: 'pause' | 'stop' | 'play') => void
  onScrollTo?: (id: string) => void
  status?: 'idle' | 'running' | 'paused'
  isFocusMode?: boolean
}

export function ChatContextBar({
  items,
  onRemoveItem,
  onClearAll,
  onAction,
  onScrollTo,
  status = 'idle',
  isFocusMode = false,
}: ChatContextBarProps) {
  if (items.length === 0) return null

  return (
    <div
      className={cn('mx-auto w-full transition-all duration-300 px-4 pb-3', isFocusMode ? 'max-w-5xl' : 'max-w-3xl')}
    >
      <div className="bg-background/40 backdrop-blur-md border border-border/40 rounded-2xl p-1.5 flex items-center justify-between gap-3 shadow-xl shadow-primary/5">
        <div className="flex items-center gap-1.5 flex-1 min-w-0 pr-2 overflow-hidden">
          <TooltipProvider>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mask-horizontal-fade pr-4">
              {items.slice(0, 3).map((item) => (
                <ChatContextChip 
                  key={item.id} 
                  item={item} 
                  onRemove={() => onRemoveItem(item.id)} 
                  onScrollTo={onScrollTo}
                />
              ))}

              {items.length > 3 && (
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="flex items-center gap-1 px-2 py-1 bg-primary/10 hover:bg-primary/20 data-[state=open]:bg-primary/20 text-primary rounded-lg transition-all text-[10px] font-bold uppercase tracking-widest active:scale-95">
                      <Icons.Plus size={10} />
                      {items.length - 3} MORE
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-64 p-2 bg-background/95 backdrop-blur-xl border border-border/40 rounded-xl shadow-2xl"
                    side="top"
                    align="start"
                  >
                    <div className="flex items-center justify-between mb-2 px-2 py-1.5 border-b border-border/40">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                        Active Contexts
                      </span>
                      <button 
                        onClick={onClearAll} 
                        className="p-1 rounded-md text-muted-foreground/40 hover:text-destructive hover:bg-destructive/10 transition-all active:scale-90"
                        title="Clear All"
                      >
                        <Icons.Trash2 size={12} />
                      </button>
                    </div>
                    <div className="space-y-0.5 max-h-48 overflow-y-auto custom-scrollbar p-1">
                      {items.slice(3).map((item) => (
                        <ChatContextChip 
                          key={item.id} 
                          item={item} 
                          onRemove={() => onRemoveItem(item.id)} 
                          onScrollTo={onScrollTo}
                          variant="list"
                        />
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              )}
            </div>
          </TooltipProvider>
        </div>

        {status !== 'idle' && (
          <div className="flex items-center gap-1 pl-3 border-l border-border/40">
            {status === 'running' ? (
              <>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 rounded-lg text-amber-500 hover:bg-amber-500/10"
                  onClick={() => onAction?.('pause')}
                >
                  <Icons.Pause size={12} fill="currentColor" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10"
                  onClick={() => onAction?.('stop')}
                >
                  <Icons.Square size={10} fill="currentColor" />
                </Button>
              </>
            ) : (
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7 rounded-lg text-green-500 hover:bg-green-500/10"
                onClick={() => onAction?.('play')}
              >
                <Icons.Play size={12} fill="currentColor" />
              </Button>
            )}
          </div>
        )}

        <button
          onClick={onClearAll}
          className="p-1.5 rounded-lg text-muted-foreground/30 hover:text-destructive hover:bg-destructive/10 transition-all active:scale-90"
        >
          <Icons.X size={14} />
        </button>
      </div>
    </div>
  )
}

function ControlButton({
  icon: Icon,
  label,
  onClick,
  variant = 'ghost',
}: {
  icon: any
  label: string
  onClick?: () => void
  variant?: 'ghost' | 'destructive' | 'warning' | 'success'
}) {
  const variantClasses = {
    ghost: 'text-muted-foreground hover:bg-foreground/5 hover:text-foreground',
    destructive: 'text-muted-foreground hover:bg-destructive/10 hover:text-destructive',
    warning: 'text-muted-foreground hover:bg-amber-500/10 hover:text-amber-500',
    success: 'text-muted-foreground hover:bg-green-500/10 hover:text-green-500',
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn('h-8 w-8 rounded-xl transition-all active:scale-90', variantClasses[variant])}
          onClick={onClick}
        >
          <Icon size={16} />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p className="text-[10px] font-bold uppercase tracking-widest">{label}</p>
      </TooltipContent>
    </Tooltip>
  )
}
