import { Icons } from '@nexus/icons'

interface LabsBlockProps {
  data: {
    experimentId: string
    name: string
    result?: any
  }
}

export function LabsBlock({ data }: LabsBlockProps) {
  if (!data) return null

  return (
    <div className="p-4 rounded-2xl border border-purple-500/20 bg-purple-500/5 my-3 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
        <Icons.FlaskConical size={80} className="text-purple-500" />
      </div>

      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 shadow-sm border border-purple-500/20">
          <Icons.Beaker size={20} />
        </div>
        <div>
          <div className="text-[10px] font-bold text-purple-600/50 uppercase tracking-[0.2em]">Experimental Lab</div>
          <div className="text-sm font-bold text-foreground/90">{data?.name || 'Experiment'}</div>
        </div>
      </div>

      <div className="relative p-3 rounded-xl bg-background/50 border border-border/20 backdrop-blur-sm">
        <pre className="text-[11px] font-mono text-muted-foreground whitespace-pre-wrap">
          {typeof data?.result === 'object'
            ? JSON.stringify(data.result, null, 2)
            : String(data?.result || 'Processing experiment...')}
        </pre>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="text-[9px] font-bold text-muted-foreground/40 uppercase tracking-tighter">
          ID: {data?.experimentId || 'Unknown'}
        </div>
        <div className="px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 text-[10px] font-bold uppercase">
          Active
        </div>
      </div>
    </div>
  )
}

