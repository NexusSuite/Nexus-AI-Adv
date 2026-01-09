import { Icons } from '@nexus/icons'
import { Button, ScrollArea, SearchInput, Badge, Separator } from '../../../index'

const MOCK_MEMORIES = [
  { id: 1, type: 'short-term', content: 'User is working on the Labs page UI.', importance: 'high', locked: false },
  {
    id: 2,
    type: 'preference',
    content: 'User prefers "Tailwind" over "CSS Modules".',
    importance: 'critical',
    locked: true,
  },
  { id: 3, type: 'error', content: 'Failed to access file system on last run.', importance: 'medium', locked: false },
  { id: 4, type: 'long-term', content: 'Project uses "Next.js 14" with App Router.', importance: 'high', locked: true },
]

export function MemoryView() {
  return (
    <div className="h-full flex flex-col p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Icons.Database className="text-primary h-6 w-6" />
            <h1 className="text-2xl font-bold tracking-tight">Memory Lab</h1>
          </div>
          <p className="text-muted-foreground">Directly inspect, edit, and categorize the AI's memory bank.</p>
        </div>
        <Button>
          <Icons.Database className="mr-2 h-4 w-4" /> Inject Memory
        </Button>
      </div>

      <div className="flex-1 flex flex-col border rounded-xl bg-card overflow-hidden">
        {/* Toolbar */}
        <div className="p-3 border-b flex gap-3 bg-muted/10">
          <div className="relative w-64">
            <SearchInput placeholder="Search memory..." />
          </div>
          <div className="h-8 w-[1px] bg-border mx-2" />
          <div className="flex gap-2">
            <Badge variant="outline" className="cursor-pointer hover:bg-accent bg-background">
              All
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-accent bg-background">
              Core
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-accent bg-background">
              Preferences
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-accent bg-background">
              Errors
            </Badge>
          </div>
        </div>

        {/* Memory List */}
        <div className="flex-1 bg-muted/10">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted text-muted-foreground font-medium border-b">
              <tr>
                <th className="px-4 py-3 w-32">Type</th>
                <th className="px-4 py-3">Content</th>
                <th className="px-4 py-3 w-24">Impact</th>
                <th className="px-4 py-3 w-24">Status</th>
                <th className="px-4 py-3 w-20 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-background">
              {MOCK_MEMORIES.map((mem) => (
                <tr key={mem.id} className="hover:bg-accent/50 group">
                  <td className="px-4 py-3">
                    <Badge variant="secondary" className="font-mono text-[10px] lowercase">
                      {mem.type}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground/90">{mem.content}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        mem.importance === 'critical'
                          ? 'bg-red-500/10 text-red-500'
                          : mem.importance === 'high'
                            ? 'bg-orange-500/10 text-orange-500'
                            : 'bg-blue-500/10 text-blue-500'
                      }`}
                    >
                      {mem.importance}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {mem.locked && <Icons.Lock size={14} className="text-primary" />}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <Icons.Edit2 size={12} />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive">
                        <Icons.Trash size={12} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
