import { Popover, PopoverContent, PopoverTrigger } from '../../../../index'
import { cn } from '@nexus/lib'
import { AssistantAvatar } from './AssistantAvatar'
import { UserAvatar } from './UserAvatar'
import { MetricRow } from './MetricRow'

interface MessageHeaderProps {
  role: 'user' | 'assistant'
  isUser: boolean
  agentId: string
  agentName: string
  metadata?: {
    reliability?: {
      fact?: number
      speculation?: number
      analysis?: number
      search?: number
    }
    tokens?: number
  }
}

export const MessageHeader = ({
  role,
  isUser,
  agentId,
  agentName,
  metadata
}: MessageHeaderProps) => {
  return (
    <div className={cn('flex items-center gap-3 px-1', isUser ? 'flex-row-reverse' : 'flex-row')}>
      <div className="shrink-0">
        {isUser ? <UserAvatar /> : <AssistantAvatar agentId={agentId} />}
      </div>

      <span className="text-[11px] font-bold text-foreground/60 uppercase tracking-tight">
        {isUser ? 'OMAR BAHAA' : agentName.toUpperCase()}
      </span>

      {!isUser && metadata && (
        <div className="flex items-center gap-4">
          <Popover>
            <PopoverTrigger asChild>
              <div className="h-1 w-24 rounded-full bg-muted/30 overflow-hidden flex cursor-help border border-border/5">
                <div
                  className="h-full bg-emerald-500/60"
                  style={{ width: `${metadata.reliability?.fact || 0}%` }}
                />
                <div
                  className="h-full bg-amber-500/60"
                  style={{ width: `${metadata.reliability?.speculation || 0}%` }}
                />
              </div>
            </PopoverTrigger>
            <PopoverContent
              className="w-64 bg-popover text-popover-foreground border-border p-4 rounded-2xl shadow-2xl space-y-3"
              side="bottom"
              align="start"
            >
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary border-b border-border/50 pb-2 mb-1">
                Response Metrics
              </div>
              <div className="space-y-2 pt-2">
                <MetricRow label="Facts" value={metadata.reliability?.fact} color="bg-emerald-500" />
                <MetricRow label="Analysis" value={metadata.reliability?.analysis} color="bg-blue-500" />
                <MetricRow label="Speculation" value={metadata.reliability?.speculation} color="bg-amber-500" />
                <MetricRow label="Search" value={metadata.reliability?.search} color="bg-purple-500" />
              </div>
              <div className="pt-2 mt-2 border-t border-border/5 text-[9px] text-muted-foreground font-medium uppercase tracking-tighter">
                Processed {metadata.tokens} unique tokens
              </div>
            </PopoverContent>
          </Popover>

          <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-tighter tabular-nums whitespace-nowrap">
            {metadata.tokens} tokens
          </span>
        </div>
      )}
    </div>
  )
}
