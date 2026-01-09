import { Blueprint } from '@nexus/types'
import {
  ScrollArea,
  Badge,
} from '../../index'
import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'

interface BlueprintsExplorerProps {
  blueprints: Blueprint[]
  selectedId: string | null
  onSelect: (id: string) => void
  searchQuery?: string
}

export function BlueprintsExplorer({ blueprints, selectedId, onSelect, searchQuery = '' }: BlueprintsExplorerProps) {
  const filtered = blueprints.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'ui':
        return Icons.Layout
      case 'backend':
        return Icons.Layers
      case 'fullstack':
        return Icons.Layers
      case 'library':
        return Icons.BookOpen
      case 'tool':
        return Icons.Wrench
      default:
        return Icons.Code
    }
  }

  return (
    <ScrollArea className="h-full">
      <div className="p-2 space-y-1">
        {filtered.map((blueprint) => {
          const Icon = getTypeIcon(blueprint.type)
          const isSelected = selectedId === blueprint.id

          return (
            <button
              key={blueprint.id}
              id={`explorer-item-${blueprint.id}`}
              onClick={() => onSelect(blueprint.id)}
              className={cn(
                'w-full flex flex-col gap-2 p-3 rounded-lg text-left transition-all border',
                isSelected
                  ? 'bg-accent border-border shadow-sm'
                  : 'bg-transparent border-transparent hover:bg-muted/50'
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className={cn(
                    "p-1.5 rounded-md",
                    isSelected ? "bg-background shadow-sm" : "bg-muted"
                  )}>
                    <Icon size={14} className={isSelected ? "text-primary" : "text-muted-foreground"} />
                  </div>
                  <span className={cn(
                    "text-sm font-medium truncate",
                    isSelected ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {blueprint.name}
                  </span>
                </div>
                {blueprint.isFavorite && (
                  <Icons.Star size={12} className="text-amber-500 fill-amber-500 shrink-0" />
                )}
              </div>

              <div className="flex flex-wrap gap-1">
                {blueprint.tags.slice(0, 3).map((tag) => (
                  <Badge 
                    key={tag} 
                    variant="secondary" 
                    className="text-[10px] px-1.5 py-0 h-4 bg-muted/50 font-normal"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </button>
          )
        })}
      </div>
    </ScrollArea>
  )
}
