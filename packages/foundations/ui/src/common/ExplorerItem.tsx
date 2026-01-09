import React, { ReactNode } from 'react'
import { Icons, LucideIcon } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { IconButton } from '../index'

export interface ExplorerItemProps {
  id?: string
  title: string
  description?: string
  icon?: LucideIcon
  iconColor?: string
  selected?: boolean
  onClick?: () => void
  actions?: ReactNode
  tags?: string[]
  count?: number | string
  className?: string
  onSendToChat?: () => void
}

export function ExplorerItem({
  id,
  title,
  description,
  icon: Icon,
  iconColor,
  selected,
  onClick,
  actions,
  tags,
  count,
  className,
  onSendToChat,
}: ExplorerItemProps) {
  return (
    <div
      id={id ? `explorer-item-${id}` : undefined}
      onClick={onClick}
      className={cn(
        'group flex flex-col gap-1 p-2.5 rounded-lg border cursor-pointer transition-all relative',
        'hover:bg-accent/40 hover:border-border/60',
        selected ? 'bg-accent border-primary/20' : 'bg-transparent border-border/40',
        className
      )}
    >
      <div className="flex items-start justify-between gap-1">
        <div className="flex items-center gap-2 min-w-0 pt-0.5">
          {Icon && (
            <div
              className={cn(
                'p-1.5 rounded-lg transition-colors',
                selected
                  ? 'bg-background ring-1 ring-border/50'
                  : 'bg-muted/50 group-hover:bg-background group-hover:ring-1 group-hover:ring-border/40',
                iconColor
              )}
            >
              <Icon
                size={16}
                className={cn(selected ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground')}
              />
            </div>
          )}
          <span
            className={cn(
              'text-sm font-medium truncate transition-colors',
              selected ? 'text-foreground' : 'text-foreground/80 group-hover:text-foreground'
            )}
          >
            {title}
          </span>

          {count !== undefined && (
            <span className="text-[10px] font-mono text-muted-foreground/70 bg-muted/50 px-1.5 py-0.5 rounded-md">
              {count}
            </span>
          )}
        </div>

        {/* Primary Actions (Top Right) */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          {onSendToChat && (
            <IconButton
              icon={Icons.Forward}
              label="Send to Chat"
              size="sm"
              className="h-5 w-5 text-muted-foreground hover:text-primary hover:bg-primary/10"
              onClick={(e) => {
                e.stopPropagation()
                onSendToChat()
              }}
              rounded="full"
              tooltipSide="bottom"
            />
          )}
          {actions}
        </div>
      </div>

      {description && (
        <p
          className={cn(
            'text-xs line-clamp-2 ml-1 transition-opacity',
            selected ? 'text-muted-foreground' : 'text-muted-foreground/80 group-hover:text-muted-foreground',
            Icon && 'ml-9'
          )}
        >
          {description}
        </p>
      )}

      {/* Bottom Area: Tags Only */}
      {tags && tags.length > 0 && (
        <div className={cn('flex flex-wrap gap-1 mt-1', Icon && 'ml-9')}>
          {tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="text-[9px] px-1 rounded-sm bg-primary/5 text-primary/80 border border-primary/10 self-center"
            >
              {t}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="text-[9px] px-1 text-muted-foreground self-center">+{tags.length - 3}</span>
          )}
        </div>
      )}
    </div>
  )
}
