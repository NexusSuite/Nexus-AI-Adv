import { cn } from '@nexus/lib'

export const MetricRow = ({ label, value, color }: { label: string; value?: number; color: string }) => (
  <div className="flex items-center justify-between gap-8 min-w-[120px]">
    <div className="flex items-center gap-2">
      <div className={cn('w-1.5 h-1.5 rounded-full', color)} />
      <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">{label}</span>
    </div>
    <span className="text-[10px] font-bold text-foreground tabular-nums">{value || 0}%</span>
  </div>
)
