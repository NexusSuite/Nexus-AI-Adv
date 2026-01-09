import { Icons } from '@nexus/icons'

interface FileBlockProps {
  data: {
    name: string
    size?: number
    url?: string
  }
  type: string
}

export function FileBlock({ data, type }: FileBlockProps) {
  if (!data) return null

  const formatSize = (bytes?: number) => {
    if (!bytes) return ''
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="p-3 border rounded-xl bg-muted/20 flex items-center gap-3 my-2 group hover:bg-muted/30 transition-colors">
      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
        <Icons.FileText size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-bold truncate text-foreground/90">{data?.name || 'File'}</div>
        <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-tight flex items-center gap-2">
          {type} {data?.size && <span>• {formatSize(data.size)}</span>}
        </div>
      </div>
      <button className="p-2 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-emerald-500">
        <Icons.Download size={14} />
      </button>
    </div>
  )
}

