import { Icons } from '@nexus/icons'
import { LabsSection } from '@nexus/types'
import { cn } from '@nexus/lib'
import { ScrollArea } from '../../index'

interface LabsSidebarProps {
  activeSection: LabsSection
  onSelect: (section: LabsSection) => void
}

export function LabsSidebar({ activeSection, onSelect }: LabsSidebarProps) {
  const sections: { id: LabsSection; label: string; icon: any }[] = [
    { id: 'training', label: 'Brain Training', icon: Icons.Brain },
    { id: 'tools', label: 'Tool Playground', icon: Icons.Wrench },
    { id: 'reasoning', label: 'Reasoning Lab', icon: Icons.GitBranch },
    { id: 'memory', label: 'Memory Lab', icon: Icons.Database },
    { id: 'simulation', label: 'Simulation Mode', icon: Icons.Play },
    { id: 'inspection', label: 'Self-Inspection', icon: Icons.Microscope },
  ]

  return (
    <ScrollArea className="h-full">
      <div className="p-2 space-y-1">
        {sections.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-accent text-accent-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
              )}
            >
              <Icon size={16} />
              {item.label}
            </button>
          )
        })}
      </div>
    </ScrollArea>
  )
}
