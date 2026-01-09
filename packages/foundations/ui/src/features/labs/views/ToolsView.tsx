import { useState } from 'react'
import { Icons } from '@nexus/icons'
import { Button, ScrollArea, Badge, Input } from '../../../index'
import { cn } from '@nexus/lib'

const MOCK_TOOLS = [
  { id: 't1', name: 'search_codebase', type: 'read', status: 'stable' },
  { id: 't2', name: 'generate_image', type: 'write', status: 'experimental' },
  { id: 't3', name: 'analyze_complexity', type: 'analysis', status: 'beta' },
]

export function ToolsView() {
  const [selectedToolId, setSelectedToolId] = useState('t1')

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 pb-2 border-b">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Icons.Wrench className="text-primary h-6 w-6" />
            <h1 className="text-2xl font-bold tracking-tight">Tool Playground</h1>
          </div>
          <Button>
            <Icons.Plus className="mr-2 h-4 w-4" /> New Tool
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar List */}
        <div className="w-64 border-r bg-muted/10 flex flex-col">
          <div className="p-3">
            <Input placeholder="Filter tools..." className="bg-background" />
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {MOCK_TOOLS.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setSelectedToolId(tool.id)}
                  className={cn(
                    'w-full flex items-center justify-between p-2.5 rounded-md text-sm transition-colors',
                    selectedToolId === tool.id
                      ? 'bg-accent text-accent-foreground font-medium'
                      : 'text-muted-foreground hover:bg-accent/50'
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Icons.Box size={14} />
                    {tool.name}
                  </div>
                  <div
                    className={cn('w-2 h-2 rounded-full', tool.status === 'stable' ? 'bg-green-500' : 'bg-yellow-500')}
                  />
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Main Editor & Console */}
        <div className="flex-1 flex flex-col">
          {/* Tool Config / Schema */}
          <div className="flex-1 border-b flex flex-col">
            <div className="flex items-center justify-between p-3 border-b bg-card">
              <div className="flex items-center gap-4">
                <span className="font-semibold text-sm">Schema Definition</span>
                <Badge variant="secondary" className="text-[10px]">
                  JSON Schema
                </Badge>
              </div>
              <Button size="sm" variant="ghost">
                <Icons.Save className="mr-2 h-4 w-4" /> Save
              </Button>
            </div>
            <div className="flex-1 bg-muted/20 p-4 font-mono text-xs text-muted-foreground overflow-auto">
              <pre>{`{
  "name": "${MOCK_TOOLS.find((t) => t.id === selectedToolId)?.name}",
  "description": "Searches the codebase for specific patterns.",
  "parameters": {
    "type": "object",
    "properties": {
       "query": { "type": "string" },
       "limit": { "type": "number" }
    }
  }
}`}</pre>
            </div>
          </div>

          {/* Test Console */}
          <div className="h-1/3 flex flex-col bg-black/5">
            <div className="p-2 border-b bg-card flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Icons.Terminal size={14} />
                Test Console
              </div>
              <Button size="sm" className="h-7 text-xs bg-green-600 hover:bg-green-700">
                <Icons.Play className="mr-1.5 h-3 w-3" /> Run
              </Button>
            </div>
            <div className="flex-1 p-4 font-mono text-xs">
              <div className="text-muted-foreground mb-2">// Input parameters</div>
              <div className="text-foreground">query: "auth_provider"</div>
              <div className="text-foreground">limit: 5</div>
              <br />
              <div className="text-green-500 opacity-60">Waiting for execution...</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
