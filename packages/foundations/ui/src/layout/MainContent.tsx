import { ReactNode } from 'react'
import { Icons } from '@nexus/icons'
import { IconButton } from '../index'

interface ContentProps {
  children: ReactNode
  headerLeft?: ReactNode
  headerCenter?: ReactNode
  headerRight?: ReactNode
  onToggleRightPanel?: () => void
  isRightPanelOpen?: boolean
}

interface StandardHeaderProps {
  left?: ReactNode
  center?: ReactNode
  right?: ReactNode
  extraRight?: ReactNode
}

function StandardHeader({ left, center, right, extraRight }: StandardHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 h-12 border-b border-border/40 shrink-0 gap-2 relative">
      <div className="flex items-center gap-2 min-w-0 overflow-hidden flex-1">{left}</div>

      {center && <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">{center}</div>}

      <div className="flex items-center gap-2 shrink-0 flex-1 justify-end">
        {extraRight}
        {right}
      </div>
    </div>
  )
}

export function MainContent({
  children,
  headerLeft,
  headerCenter,
  headerRight,
  onToggleRightPanel,
  isRightPanelOpen,
}: ContentProps) {
  return (
    <div className="flex flex-col h-full w-full">
      <StandardHeader
        left={headerLeft}
        center={headerCenter}
        extraRight={headerRight}
        right={
          onToggleRightPanel && (
            <IconButton
              icon={isRightPanelOpen ? Icons.PanelRightClose : Icons.PanelRightOpen}
              label="Toggle Right Panel"
              onClick={onToggleRightPanel}
              size="sm"
              rounded="md"
              variant="ghost"
            />
          )
        }
      />

      <div className="flex-1 overflow-hidden relative">{children}</div>
    </div>
  )
}
