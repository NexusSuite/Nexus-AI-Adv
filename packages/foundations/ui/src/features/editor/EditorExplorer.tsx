import { useState } from 'react'
import { Icons } from '@nexus/icons'
import { ScrollArea } from '../../index'
import { cn } from '@nexus/lib'

// Mock Data for Tree
const MOCK_FILES = [
  {
    id: '1',
    name: 'app',
    type: 'folder',
    children: [
      {
        id: '1-1',
        name: 'components',
        type: 'folder',
        children: [
          { id: '1-1-1', name: 'Button.tsx', type: 'file' },
          { id: '1-1-2', name: 'Input.tsx', type: 'file' },
        ],
      },
      { id: '1-2', name: 'layout.tsx', type: 'file' },
      { id: '1-3', name: 'page.tsx', type: 'file' },
    ],
  },
  { id: '2', name: 'lib', type: 'folder', children: [{ id: '2-1', name: 'utils.ts', type: 'file' }] },
  { id: '3', name: 'public', type: 'folder', children: [] },
  { id: '4', name: 'package.json', type: 'file' },
]

export function EditorExplorer() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ '1': true, '1-1': true })

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const FileTreeItem = ({ item, level = 0 }: { item: any; level?: number }) => {
    const isFolder = item.type === 'folder'
    const isExpanded = expanded[item.id]
    const paddingLeft = level * 12 + 12

    return (
      <div id={`explorer-item-${item.id}`}>
        <div
          className="flex items-center gap-1.5 py-1 px-2 hover:bg-accent/50 cursor-pointer text-sm group"
          style={{ paddingLeft: `${paddingLeft}px` }}
          onClick={() => isFolder && toggleExpand(item.id)}
        >
          {isFolder && (
            <span className={cn('text-muted-foreground transition-transform', isExpanded && 'rotate-90')}>
              <Icons.ChevronRight size={12} />
            </span>
          )}
          {!isFolder && <span className="w-3" />}
          <span className="text-muted-foreground">
            {isFolder ? (
              <Icons.Folder size={14} className={isExpanded ? 'fill-muted-foreground/20 text-muted-foreground' : ''} />
            ) : item.name.endsWith('tsx') ? (
              <Icons.Code2 size={14} className="text-blue-400" />
            ) : item.name.endsWith('json') ? (
              <Icons.FileJson size={14} className="text-yellow-400" />
            ) : (
              <Icons.FileCode size={14} />
            )}
          </span>
          <span className="truncate">{item.name}</span>
        </div>

        {isFolder && isExpanded && item.children && (
          <div>
            {item.children.map((child: any) => (
              <FileTreeItem key={child.id} item={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full w-full">
      <ScrollArea className="flex-1 py-2">
        {MOCK_FILES.map((item) => (
          <FileTreeItem key={item.id} item={item} />
        ))}
      </ScrollArea>
    </div>
  )
}
