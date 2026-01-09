import { useState } from 'react'
import { ScrollArea, IconButton } from '../../index'
import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { MEMORY_GRAPH_DATA, CATEGORY_COLORS } from '@nexus/data'

interface MemoryPreviewProps {
  selectedNodeId?: string | null
}

export function MemoryPreview({ selectedNodeId }: MemoryPreviewProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const selectedNode = selectedNodeId ? MEMORY_GRAPH_DATA.nodes.find((n) => n.id === selectedNodeId) : null
  const selectedColor = selectedNode ? CATEGORY_COLORS[selectedNode.category] : null

  const Content = ({ isFull = false }: { isFull?: boolean }) => (
    <div className={cn("flex flex-col h-full", isFull && "max-w-4xl mx-auto w-full")}>
      <div className="flex items-center justify-between px-4 h-12 border-b border-border/40 shrink-0">
        <div className="flex items-center gap-2">
          <Icons.Network size={14} className="text-muted-foreground" />
          <span className="text-xs font-bold uppercase tracking-widest text-foreground">Node Details</span>
        </div>
        <div className="flex items-center gap-1">
          <IconButton 
            icon={isFull ? Icons.Minimize2 : Icons.Maximize2} 
            onClick={() => setIsPreviewOpen(!isPreviewOpen)}
            size="sm"
            variant="ghost"
          />
          {isFull && (
            <IconButton 
              icon={Icons.X} 
              onClick={() => setIsPreviewOpen(false)}
              size="sm"
              variant="ghost"
            />
          )}
        </div>
      </div>

      <ScrollArea className="flex-1">
        {selectedNode ? (
          <div className="p-4 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedColor || '#666' }} />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {selectedNode.category}
                </span>
              </div>
              <h2 className={cn("font-semibold text-foreground", isFull ? "text-3xl" : "text-xl")}>
                {selectedNode.name}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted/30 p-2.5 rounded border border-border/40">
                <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                  <Icons.Hash size={12} />
                  <span className="text-[10px] uppercase font-semibold">Value</span>
                </div>
                <span className="text-lg font-mono font-medium">{selectedNode.val}</span>
              </div>
              <div className="bg-muted/30 p-2.5 rounded border border-border/40">
                <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                  <Icons.Tag size={12} />
                  <span className="text-[10px] uppercase font-semibold">ID</span>
                </div>
                <span className="text-xs font-mono text-muted-foreground truncate block">
                  {selectedNode.id.substring(0, 8)}...
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-border/40">
              <h3 className="text-sm font-medium">Relationships</h3>
              <p className="text-sm text-muted-foreground">
                This node is connected to other concepts in the semantic graph. Explore the visual graph to see its neighbors.
              </p>
            </div>
          </div>
        ) : (
          <div className="p-4 flex flex-col items-center justify-center text-center text-muted-foreground h-full min-h-[200px]">
            <Icons.Network size={32} className="opacity-20 mb-3" />
            <p className="text-sm">Select a memory node to view details</p>
            <p className="text-xs opacity-50 mt-1">Click on any node in the graph</p>
          </div>
        )}
      </ScrollArea>
    </div>
  )

  return (
    <div className="flex flex-col h-full">
      <Content />
      {isPreviewOpen && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm p-8 flex items-center justify-center">
          <div className="w-[90vw] h-[85vh] bg-background border border-border rounded-xl shadow-2xl overflow-hidden relative flex flex-col">
            <Content isFull={true} />
          </div>
        </div>
      )}
    </div>
  )
}
