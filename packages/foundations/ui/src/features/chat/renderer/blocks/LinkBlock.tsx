import { Icons } from '@nexus/icons'
import type { BlockDisplayMode } from '@nexus/engine'

interface LinkBlockProps {
  data: {
    url: string
    title?: string
    description?: string
  }
  mode: BlockDisplayMode
}

export function LinkBlock({ data, mode }: LinkBlockProps) {
  if (!data) return null

  if (mode === 'inline') {
    return (
      <a
        href={data?.url || '#'}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline inline-flex items-center gap-1"
      >
        {data?.url || 'Link'}
      </a>
    )
  }

  return (
    <div className="p-3 border rounded-xl bg-muted/20 flex items-center gap-3 my-2">
      <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
        <Icons.ExternalLink size={14} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-bold truncate">{data?.title || data?.url || 'Link'}</div>
        {data?.description && <div className="text-[10px] text-muted-foreground truncate">{data.description}</div>}
      </div>
    </div>
  )
}

