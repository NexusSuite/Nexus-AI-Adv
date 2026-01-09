import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'

interface CategoryCardProps {
  label: string
  itemsCount: number
  icon: any
  color: string
  isActive: boolean
  onClick?: () => void
}

export function CategoryCard({ label, itemsCount, icon: Icon, color, isActive, onClick }: CategoryCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'h-10 px-3 flex items-center gap-2.5 rounded-xl border transition-all active:scale-95 group/card relative overflow-hidden',
        isActive
          ? 'bg-primary/10 border-primary/30 shadow-lg shadow-primary/5'
          : 'bg-primary/[0.03] border-primary/10 hover:bg-primary/10 hover:border-primary/20'
      )}
    >
      <div
        className={cn(
          'w-6 h-6 rounded-lg bg-white/50 dark:bg-black/20 flex items-center justify-center relative z-10',
          color
        )}
      >
        <Icon size={13} strokeWidth={2.5} />
      </div>
      <div className="flex flex-col items-start leading-none gap-0.5 relative z-10">
        <span className="text-[10px] font-bold uppercase tracking-tight text-foreground/80">{label}</span>
        <span className="text-[9px] font-bold text-muted-foreground/50 whitespace-nowrap">{itemsCount} items</span>
      </div>
      <Icons.ChevronUp
        size={12}
        className={cn(
          'text-muted-foreground/30 transition-all duration-300 relative z-10',
          isActive ? 'text-primary scale-110' : 'group-hover/card:text-muted-foreground/60'
        )}
      />

      {/* Subtle blue depth for non-active cards */}
      {!isActive && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-50 group-hover/card:opacity-100 transition-opacity" />
      )}
    </button>
  )
}
