import { forwardRef } from 'react'
import { Button, ButtonProps } from './button'
import { Tooltip, TooltipTrigger, TooltipContent } from './tooltip'
import { cn } from '@nexus/lib'

export interface IconButtonProps extends Omit<ButtonProps, 'size'> {
  icon: any
  iconSize?: number
  isActive?: boolean
  label?: string
  badge?: number | string
  badgeVariant?: 'primary' | 'destructive' | 'outline'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  tooltipSide?: 'top' | 'right' | 'bottom' | 'left'
}

const sizeMap = {
  sm: { button: 'h-6 w-6', icon: 14, badge: '-top-1 -right-1 min-w-[12px] h-[12px] text-[8px]' },
  md: { button: 'h-7 w-7', icon: 16, badge: '-top-1 -right-1 min-w-[14px] h-[14px] text-[9px]' },
  lg: { button: 'h-8 w-8', icon: 18, badge: '-top-1 -right-1 min-w-[16px] h-[16px] text-[10px]' },
  xl: { button: 'h-9 w-9', icon: 20, badge: '-top-1.5 -right-1.5 min-w-[18px] h-[18px] text-[11px]' },
}

const badgeVariants = {
  primary: 'bg-primary text-primary-foreground',
  destructive: 'bg-destructive text-destructive-foreground',
  outline: 'bg-background text-foreground border border-border shadow-sm',
}

const roundedMap = {
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  full: 'rounded-full',
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon: Icon,
      iconSize,
      label,
      isActive,
      badge,
      badgeVariant = 'primary',
      size = 'md',
      rounded = 'md',
      tooltipSide = 'right',
      className,
      ...props
    },
    ref
  ) => {
    const dimensions = sizeMap[size as keyof typeof sizeMap] || sizeMap.md
    const roundedClass = roundedMap[rounded as keyof typeof roundedMap] || roundedMap.md
    const finalIconSize = iconSize || dimensions.icon

    const ButtonElement = (
      <Button
        ref={ref}
        variant="ghost"
        size="icon"
        className={cn(
          'relative',
          dimensions.button,
          roundedClass,
          'transition-all duration-200',
          isActive
            ? 'bg-blue-500/10 !text-blue-500 hover:bg-blue-500/10'
            : 'text-muted-foreground hover:text-foreground',
          className
        )}
        aria-label={label}
        {...props}
      >
        <Icon size={finalIconSize} strokeWidth={isActive ? 2.5 : 2} />
        {badge !== undefined && (
          <div
            className={cn(
              'absolute flex items-center justify-center rounded-full font-bold px-1',
              dimensions.badge,
              badgeVariants[badgeVariant as keyof typeof badgeVariants] || badgeVariants.primary
            )}
          >
            {badge}
          </div>
        )}
      </Button>
    )

    if (label) {
      return (
        <Tooltip>
          <TooltipTrigger asChild>{ButtonElement}</TooltipTrigger>
          <TooltipContent side={tooltipSide}>{label}</TooltipContent>
        </Tooltip>
      )
    }

    return ButtonElement
  }
)

IconButton.displayName = 'IconButton'
