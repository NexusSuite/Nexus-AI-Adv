import { Icons } from '@nexus/icons'
import { Button } from '../../index'
import { cn } from '@nexus/lib'

export function Watcher() {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-1 mb-2">
        <div className="text-xs font-medium text-muted-foreground">Diagnostics</div>
        <div className="flex gap-1 bg-muted/30 p-0.5 rounded-md border border-border/40">
          <Button
            variant="ghost"
            size="icon"
            className="h-5 w-5 hover:bg-background hover:shadow-sm transition-all text-green-500"
          >
            <Icons.Play size={10} fill="currentColor" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-5 w-5 hover:bg-background hover:shadow-sm transition-all text-muted-foreground"
          >
            <Icons.Pause size={10} fill="currentColor" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="group flex gap-2 items-start p-2 rounded-md hover:bg-muted/50 transition-colors border border-transparent hover:border-border/40 cursor-pointer">
          <Icons.XCircle size={14} className="text-red-500 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium truncate text-foreground">Runtime Error</div>
            <div className="text-[10px] text-muted-foreground truncate font-mono">
              Uncaught ReferenceError: process is not defined
            </div>
          </div>
          <div className="opacity-0 group-hover:opacity-100 text-[9px] bg-red-500/10 text-red-500 px-1 rounded border border-red-500/20">
            Main.tsx:24
          </div>
        </div>

        {/* Warning Items */}
        {[1, 2].map((i) => (
          <div
            key={i}
            className="group flex gap-2 items-start p-2 rounded-md hover:bg-muted/50 transition-colors border border-transparent hover:border-border/40 cursor-pointer"
          >
            <Icons.AlertCircle size={14} className="text-amber-500 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate text-foreground">Unused Import detected</div>
              <div className="text-[10px] text-muted-foreground truncate font-mono">
                import {'{ Button }'} from '@/components/ui/button'
              </div>
            </div>
            <div className="opacity-0 group-hover:opacity-100 text-[9px] bg-amber-500/10 text-amber-500 px-1 rounded border border-amber-500/20">
              Sidebar.tsx:1{i}
            </div>
          </div>
        ))}

        {/* Info Item */}
        <div className="group flex gap-2 items-start p-2 rounded-md hover:bg-muted/50 transition-colors border border-transparent hover:border-border/40 cursor-pointer">
          <Icons.Info size={14} className="text-blue-500 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium truncate text-foreground">TypeScript Info</div>
            <div className="text-[10px] text-muted-foreground truncate">Project is compiled in strict mode.</div>
          </div>
        </div>

        {/* Success Status */}
        <div className="flex gap-2 items-start p-2 rounded-md bg-green-500/5 border border-green-500/20 mt-4">
          <Icons.CheckCircle2 size={14} className="text-green-500 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium truncate text-green-700 dark:text-green-400">All checks passed</div>
            <div className="text-[10px] text-green-600/80 dark:text-green-500/70 truncate">Last scan: Just now</div>
          </div>
        </div>
      </div>
    </div>
  )
}
