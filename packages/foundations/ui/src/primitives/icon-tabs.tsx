import { cn } from '@nexus/lib'
import { Fragment } from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip'

interface Tab {
  id: string
  icon: any
  label?: string
}

interface IconTabsProps {
  tabs: Tab[]
  activeTab: string
  onChange: (tabId: string) => void
  className?: string
  tabClassName?: string
  showIndicator?: boolean
  showLabelOnSelection?: boolean
}

export function IconTabs({
  tabs,
  activeTab,
  onChange,
  className,
  tabClassName,
  showIndicator = true,
  showLabelOnSelection = false,
}: IconTabsProps) {
  return (
    <div className={cn('flex items-center h-full gap-2', className)}>
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id
        const showLabel = showLabelOnSelection && isActive && tab.label

        return (
          <Fragment key={tab.id}>
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => onChange(tab.id)}
                  className={cn(
                    'relative h-full flex items-center justify-center gap-2 transition-all duration-200 outline-none px-3',
                    isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                    tabClassName
                  )}
                  type="button"
                >
                  <Icon size={14} />

                  {showLabel && (
                    <span className="text-xs font-medium animate-in fade-in slide-in-from-left-1 duration-200 whitespace-nowrap">
                      {tab.label}
                    </span>
                  )}

                  {showIndicator && isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-t-full" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="text-xs">
                {tab.label || tab.id}
              </TooltipContent>
            </Tooltip>
          </Fragment>
        )
      })}
    </div>
  )
}
