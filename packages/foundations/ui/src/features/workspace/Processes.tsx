import { Badge } from '../../index'
import { Icons } from '@nexus/icons'

export function Processes() {
  return (
    <div className="space-y-4 pt-1">
      {/* Context Window & AI Mindset */}
      <div className="bg-muted/30 rounded-lg p-3 border border-border/40 space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icons.Cpu size={12} className="text-blue-400 shrink-0" />
            <span className="text-xs font-semibold">Active Context</span>
          </div>
          <span className="text-[10px] text-muted-foreground font-mono">4.1k / 8.2k tokens</span>
        </div>
        <div className="w-full bg-muted/50 h-1.5 rounded-full overflow-hidden border border-border/20">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full w-[49%] transition-all duration-1000" />
        </div>
      </div>

      {/* Vector Memory Stats */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-muted/20 rounded-lg p-2 border border-border/40 hover:bg-muted/30 transition-colors">
          <div className="flex items-center gap-1.5 mb-1">
            <Icons.Layers size={10} className="text-purple-400" />
            <span className="text-[10px] font-medium">Embeddings</span>
          </div>
          <div className="text-xs font-mono font-bold">12,405</div>
        </div>
        <div className="bg-muted/20 rounded-lg p-2 border border-border/40 hover:bg-muted/30 transition-colors">
          <div className="flex items-center gap-1.5 mb-1">
            <Icons.Zap size={10} className="text-yellow-400" />
            <span className="text-[10px] font-medium">Cache Hit</span>
          </div>
          <div className="text-xs font-mono font-bold text-green-500">94%</div>
        </div>
      </div>

      {/* File Watcher & Live Sync */}
      <div className="bg-muted/20 rounded-lg p-2.5 border border-border/40 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icons.HardDrive size={11} className="text-orange-400 shrink-0" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/80">Live Watcher</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500"></span>
            </span>
            <span className="text-[9px] text-muted-foreground font-medium">Scanning</span>
          </div>
        </div>
        <div className="text-[9px] text-muted-foreground bg-background/50 p-2 rounded border border-border/30 font-mono truncate shadow-inner">
          .../chat/input/ChatInputArea.tsx
        </div>
      </div>
    </div>
  )
}
