import { Icons } from '@nexus/icons'

interface ImageBlockProps {
  data: {
    url: string
    preview?: string
    width?: number
    height?: number
    name?: string
  }
  mode?: string
}

export function ImageBlock({ data, mode }: ImageBlockProps) {
  if (!data) return null

  if (mode === 'chip') {
    return (
      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-500 text-[10px] font-bold mx-1 align-middle">
        <Icons.Image size={10} strokeWidth={2.5} />
        <span className="max-w-[100px] truncate uppercase tracking-tight">{data?.name || 'Image'}</span>
      </div>
    )
  }

  return (
    <div className="my-3 rounded-2xl overflow-hidden border border-border/10 shadow-sm bg-muted/20 group relative">
      <img src={data?.url || data?.preview || ''} alt="" className="w-full h-auto max-h-[400px] object-cover" />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
        <button className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all scale-90 group-hover:scale-100">
          <Icons.Maximize2 size={18} />
        </button>
        <button className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all scale-90 group-hover:scale-100 delay-75">
          <Icons.Download size={18} />
        </button>
      </div>
    </div>
  )
}

