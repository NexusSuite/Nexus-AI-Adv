import { ReactNode } from 'react'
import { Icons } from '@nexus/icons'
import { IconButton } from '../index'

interface RightPanelProps {
  children: ReactNode
  headerLeft?: ReactNode
  isExpanded?: boolean
  onToggleExpand?: () => void
}

export function RightPanel({
  children,
  headerLeft,
  isExpanded,
  onToggleExpand
}: RightPanelProps) {
  return (
    <div className="flex flex-col h-full w-full bg-background">
      {/* Header */}
      <div className="flex items-center justify-between h-12 border-b border-border/40 shrink-0 gap-2">
        <div className="flex-1 h-full min-w-0 overflow-hidden px-4 flex items-center">
          {headerLeft}
        </div>
        <div className="flex items-center gap-1 shrink-0 px-4 h-full">
          {onToggleExpand && (
            <IconButton
              icon={isExpanded ? Icons.ChevronsRightLeft : Icons.Maximize}
              label={isExpanded ? 'Restore' : 'Maximize'}
              onClick={onToggleExpand}
              size="sm"
              rounded="md"
              variant="ghost"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
            />
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  )
}
