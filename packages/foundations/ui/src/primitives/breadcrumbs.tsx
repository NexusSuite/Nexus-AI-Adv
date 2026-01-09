import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'

interface BreadcrumbsProps {
  items: string[]
  separator?: React.ReactNode
  className?: string
  itemClassName?: string
  activeClassName?: string
  onItemClick?: (index: number) => void
}

export function Breadcrumbs({
  items,
  separator,
  className,
  itemClassName,
  activeClassName = 'text-foreground font-medium',
  onItemClick,
}: BreadcrumbsProps) {
  const defaultSeparator = <Icons.ChevronRight size={12} />

  return (
    <div
      className={cn(
        'flex items-center gap-1.5 text-xs text-muted-foreground whitespace-nowrap overflow-hidden',
        className
      )}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1

        return (
          <div key={index} className="flex items-center gap-1.5">
            <span
              className={cn(
                itemClassName,
                isLast && activeClassName,
                onItemClick && 'cursor-pointer hover:text-foreground'
              )}
              onClick={() => onItemClick?.(index)}
            >
              {item}
            </span>
            {!isLast && (separator || defaultSeparator)}
          </div>
        )
      })}
    </div>
  )
}
