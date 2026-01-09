import { useRef, useEffect, useState } from 'react'
import ForceGraph from 'force-graph'
import {
  MainLayout,
  MemoryExplorer,
  MemoryPreview,
  UnifiedSearchBox,
  IconButton
} from '@nexus/ui'
import { MEMORY_GRAPH_DATA, CATEGORY_COLORS } from '@nexus/data'
import { Icons } from '@nexus/icons'

export default function MemoryPage() {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const graphRef = useRef<any>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const computedStyle = getComputedStyle(document.documentElement)
    const bgColor = computedStyle.getPropertyValue('--background').trim() || '#09090b'
    const isDark = document.documentElement.classList.contains('dark')

    const graph = (ForceGraph as any)()(containerRef.current)
      .graphData(MEMORY_GRAPH_DATA)
      .backgroundColor(bgColor)
      .nodeRelSize(6)
      .nodeId('id')
      .nodeVal('val')
      .nodeLabel('name')
      .nodeColor((node: any) => (CATEGORY_COLORS as any)[node.category] || '#666')
      .nodeCanvasObject((node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
        const n = node
        const label = n.name
        const fontSize = Math.max(10 / globalScale, 3)
        const nodeSize = Math.max(0.1, n.val / 3)
        const color = (CATEGORY_COLORS as any)[n.category] || '#666'

        ctx.beginPath()
        ctx.arc(n.x || 0, n.y || 0, nodeSize, 0, 2 * Math.PI)
        const gradient = ctx.createRadialGradient(n.x || 0, n.y || 0, 0, n.x || 0, n.y || 0, nodeSize)
        gradient.addColorStop(0, color)
        gradient.addColorStop(0.7, color)
        gradient.addColorStop(1, isDark ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.3)')
        ctx.fillStyle = gradient
        ctx.fill()

        ctx.font = `${fontSize}px Inter, sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = isDark ? '#fff' : '#000'
        ctx.fillText(label, n.x || 0, (n.y || 0) + nodeSize + fontSize + 2)
      })
      .onNodeClick((node: any) => {
        setSelectedNodeId(node.id)
        if (node.x !== undefined && node.y !== undefined) {
          graph.centerAt(node.x, node.y, 500)
          graph.zoom(2.5, 500)
        }
      })

    graphRef.current = graph
    return () => graph._destructor()
  }, [])

  return (
    <MainLayout
      activePage="memory"
      leftPanelHeader={
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm text-foreground">Neural Memory</span>
        </div>
      }
      leftPanelToolbar={
        <UnifiedSearchBox
          placeholder="Search memory..."
          query=""
          onSearch={() => {}}
          className="flex-1"
          filterOptions={[
            { id: 'short-term', label: 'Short-term', count: 12 },
            { id: 'long-term', label: 'Long-term', count: 45 },
            { id: 'errors', label: 'Errors', count: 2 },
            { id: 'concepts', label: 'Concepts', count: 8 },
          ]}
          selectedFilters={[]}
          onFilterChange={() => {}}
        />
      }
      leftPanelToolbarActions={
        <div className="flex items-center gap-1">
          <IconButton icon={Icons.Plus} label="Add Memory" size="sm" rounded="md" />
        </div>
      }
      leftPanel={
        <MemoryExplorer 
          selectedId={selectedNodeId} 
          onSelect={setSelectedNodeId} 
        />
      }
      rightPanel={<MemoryPreview selectedNodeId={selectedNodeId} />}
    >
      <div className="h-full w-full relative overflow-hidden bg-background">
        <div className="absolute top-4 left-4 z-10 pointer-events-none">
          <h1 className="text-lg font-semibold tracking-tight">Neural Memory</h1>
          <p className="text-xs text-muted-foreground">AI semantic connections</p>
        </div>

        <div className="absolute bottom-4 left-4 z-10 flex flex-col gap-1 text-[10px]">
          {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
            <div key={cat} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
              <span className="capitalize text-muted-foreground">{cat}</span>
            </div>
          ))}
        </div>

        <div ref={containerRef} className="w-full h-full" />
      </div>
    </MainLayout>
  )
}
