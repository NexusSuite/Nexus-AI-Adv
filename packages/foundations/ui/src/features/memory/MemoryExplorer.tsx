import { Button, ScrollArea, IconButton } from '../../index'
import { Icons } from '@nexus/icons'
import { MEMORY_GRAPH_DATA, CATEGORY_COLORS } from '@nexus/data'
import { cn } from '@nexus/lib'
import { UnifiedSearchBox } from '../../common/UnifiedSearchBox'

interface MemoryExplorerProps {
  selectedId?: string | null
  onSelect?: (id: string) => void
}

export function MemoryExplorer({ selectedId, onSelect }: MemoryExplorerProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Content Area */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {MEMORY_GRAPH_DATA.nodes.map((node) => {
            const color = CATEGORY_COLORS[node.category]
            const isSelected = selectedId === node.id

            return (
              <div
                key={node.id}
                id={`explorer-item-${node.id}`}
                onClick={() => onSelect?.(node.id)}
                className={cn(
                  'flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition-colors text-sm',
                  isSelected
                    ? 'bg-accent text-accent-foreground font-medium'
                    : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                )}
              >
                <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: color || '#666' }} />

                <span className="truncate flex-1">{node.name}</span>
                {node.val > 10 && <Icons.Database size={10} className="opacity-50" />}
              </div>
            )
          })}
        </div>
      </ScrollArea>
    </div>
  )
}
