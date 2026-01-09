import { ReactNode } from 'react'

interface SidebarProps {
  iconRail: ReactNode
  panel: ReactNode
}

export function Sidebar({ iconRail, panel }: SidebarProps) {
  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* Icon Rail: Borders might be handled by Rail component or here. "right border in iconrail" */}
      <div className="h-full shrink-0 z-10 border-r border-border/40 flex flex-col">{iconRail}</div>

      {/* Left Panel Content */}
      {panel && <div className="flex-1 h-full overflow-hidden flex flex-col min-w-0">{panel}</div>}
    </div>
  )
}
