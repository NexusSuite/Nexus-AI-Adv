import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'

interface ExpandButtonProps {
  isExpanded: boolean
  onClick: () => void
}

export function ExpandButton({ isExpanded, onClick }: ExpandButtonProps) {
  return (
    <div
      className={cn(
        'absolute inset-x-0 bottom-0 flex flex-col items-center justify-end transition-all',
        !isExpanded
          ? 'h-32 bg-gradient-to-t from-background/95 via-background/60 to-transparent px-0 pb-0'
          : 'relative bg-transparent p-0'
      )}
    >
      <button
        onClick={onClick}
        className="w-full h-12 flex items-center justify-center gap-2 border-t border-border/10 hover:bg-primary/5 text-[10px] font-bold text-primary/60 hover:text-primary transition-all active:scale-[0.99] group select-none uppercase tracking-widest"
      >
        {isExpanded ? (
          <>
            <Icons.ChevronUp size={12} className="group-hover:-translate-y-0.5 transition-transform" /> COLLAPSE MESSAGE
          </>
        ) : (
          <>
            <Icons.ChevronDown size={12} className="group-hover:translate-y-0.5 transition-transform" /> EXPAND MESSAGE
          </>
        )}
      </button>
    </div>
  )
}
