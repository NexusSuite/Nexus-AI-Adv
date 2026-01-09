import { Icons } from '@nexus/icons'
import { Button } from './button'
import { cn } from '@nexus/utils'

interface FullscreenOverlayProps {
  isOpen: boolean
  onClose: () => void
  onMinimize?: () => void
  children: React.ReactNode
  className?: string
  contentClassName?: string
  showMinimize?: boolean
}

export function FullscreenOverlay({
  isOpen,
  onClose,
  onMinimize,
  children,
  className,
  contentClassName,
  showMinimize = true,
}: FullscreenOverlayProps) {
  if (!isOpen) return null

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 bg-background/95 backdrop-blur-sm p-8 flex items-center justify-center',
        className
      )}
    >
      <div
        className={cn(
          'w-[90vw] h-[85vh] bg-background border border-border rounded-xl shadow-2xl overflow-hidden relative flex flex-col',
          contentClassName
        )}
      >
        <div className="absolute top-4 right-4 flex items-center gap-1 z-10">
          {showMinimize && onMinimize && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-muted-foreground hover:text-foreground"
              onClick={onMinimize}
            >
              <Icons.Minimize2 size={14} />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-muted-foreground hover:text-foreground"
            onClick={onClose}
          >
            <Icons.X size={14} />
          </Button>
        </div>
        {children}
      </div>
    </div>
  )
}
