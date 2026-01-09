import { ReactNode } from 'react'
import { Icons } from '@nexus/icons'
import { IconButton } from '../index'

interface PanelHeaderProps {
  left?: ReactNode
  right?: ReactNode
}

interface LeftPanelProps {
  children?: ReactNode
  headerLeft?: ReactNode
  onClose?: () => void
  toolbarLeft?: ReactNode
  toolbarRight?: ReactNode
}

function StandardHeader({ left, right }: PanelHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 h-12 border-b border-border/40 shrink-0 gap-2">
      <div className="flex items-center gap-2 min-w-0 overflow-hidden">{left}</div>
      <div className="flex items-center gap-1 shrink-0">{right}</div>
    </div>
  )
}

export function LeftPanel({ children, headerLeft, onClose, toolbarLeft, toolbarRight }: LeftPanelProps) {
  return (
    <div className="flex flex-col h-full w-full">
      {/* Header */}
      <StandardHeader
        left={headerLeft}
        right={
          onClose && (
            <IconButton
              icon={Icons.PanelLeftClose}
              label="Close Panel"
              onClick={onClose}
              size="sm"
              rounded="md"
              tooltipSide="bottom"
            />
          )
        }
      />

      {/* Toolbar - Optional but requested in structure */}
      {(toolbarLeft || toolbarRight) && (
        <div className="flex justify-between items-center px-4 py-2 gap-2 border-b border-border/40 min-h-[40px]">
          <div className="flex items-center gap-2 flex-1 min-w-0">{toolbarLeft}</div>
          <div className="flex items-center gap-2 shrink-0">{toolbarRight}</div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">{children}</div>
    </div>
  )
}
