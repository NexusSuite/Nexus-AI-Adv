import { Icons } from '@nexus/icons'
import { Button } from './button'
import { cn } from '@nexus/lib'

interface ExpandCollapseButtonProps {
  isExpanded: boolean
  onToggle: () => void
  className?: string
  size?: 'sm' | 'md'
}

const sizeMap = {
  sm: { button: 'h-6 w-6', icon: 14 },
  md: { button: 'h-7 w-7', icon: 15 },
}

export function ExpandCollapseButton({ isExpanded, onToggle, className, size = 'md' }: ExpandCollapseButtonProps) {
  const sizes = sizeMap[size]
  const Icon = isExpanded ? Icons.ChevronsDownUp : Icons.ChevronsUpDown
  const title = isExpanded ? 'Collapse All' : 'Expand All'

  return (
    <Button variant="ghost" size="icon" className={cn(sizes.button, className)} title={title} onClick={onToggle}>
      <Icon size={sizes.icon} />
    </Button>
  )
}
