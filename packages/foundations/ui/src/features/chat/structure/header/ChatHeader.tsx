import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
  Badge,
  Button,
} from '../../../../index'
import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { Agent } from '@nexus/types'
import { getAgentSolidColor } from '@nexus/config'

interface ChatHeaderProps {
  allAgents: Agent[]
  selectedAgentIds: string[]
  onToggleAgent: (id: string) => void
  onResetAgents?: () => void
  title: string
  subtitle?: string
}

export function ChatHeader({
  allAgents,
  selectedAgentIds,
  onToggleAgent,
  onResetAgents,
  title,
  subtitle,
}: ChatHeaderProps) {
  const MAX_DISPLAY = 2

  const selectedAgents = allAgents.filter((a) => selectedAgentIds.includes(a.id))

  const displayAgents =
    selectedAgents.length > 0
      ? selectedAgents
      : [allAgents.find((a) => a.name === 'Nexus') || { id: 'nexus', name: 'Nexus', color: 'bg-primary/20' }]

  const visibleAgents = displayAgents.slice(0, MAX_DISPLAY)
  const remainingCount = displayAgents.length - MAX_DISPLAY

  const isResetDisabled = selectedAgentIds.length === 1 && selectedAgentIds[0] === 'nexus'

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500'
      case 'loaded':
        return 'bg-amber-500'
      case 'inactive':
        return 'bg-red-500'
      default:
        return 'bg-slate-500'
    }
  }

  return (
    <div className="flex items-center gap-3">
      {/* Avatar Group */}
      <div className="flex items-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center -space-x-2 cursor-pointer group outline-none">
              {visibleAgents.map((agent) => (
                <div key={agent.id} className="relative ring-2 ring-background rounded-full transition-all shadow-sm">
                  <Avatar className="h-6 w-6 border border-white/5">
                    {agent.avatar && <AvatarImage src={agent.avatar} />}
                    <AvatarFallback className={cn('text-[10px] text-white font-bold', getAgentSolidColor(agent.color || ''))}>
                      {agent.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={cn(
                      'absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full border border-background ring-1 ring-background',
                      getStatusColor(agent.status)
                    )}
                  />
                </div>
              ))}

              {remainingCount > 0 && (
                <div className="relative z-10 ring-2 ring-background rounded-full">
                  <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-medium text-muted-foreground">
                    +{remainingCount}
                  </div>
                </div>
              )}
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48 p-1 rounded-xl py-1.5 px-1.5">
            <div className="flex items-center justify-between px-2 py-2 mb-0.5">
              <DropdownMenuLabel className="text-[10px] text-muted-foreground/60 font-normal uppercase tracking-wider p-0">
                Select Agents
              </DropdownMenuLabel>
              {onResetAgents && (
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    'h-3.5 w-3.5 transition-colors',
                    isResetDisabled
                      ? 'text-muted-foreground/50 cursor-not-allowed'
                      : 'text-muted-foreground/40 hover:text-foreground'
                  )}
                  onClick={(e) => {
                    e.stopPropagation()
                    if (!isResetDisabled) {
                      onResetAgents()
                    }
                  }}
                  disabled={isResetDisabled}
                >
                  <Icons.RotateCcw size={12} />
                </Button>
              )}
            </div>

            <div className="space-y-1">
              {allAgents.map((agent) => {
                const isSelected = selectedAgentIds.includes(agent.id)
                return (
                  <DropdownMenuItem
                    key={agent.id}
                    className={cn(
                      'justify-between cursor-pointer rounded-lg py-1.5 px-2 transition-colors text-xs',
                      isSelected && 'bg-blue-500/10 focus:bg-blue-500/15 text-blue-700 dark:text-blue-300'
                    )}
                    onSelect={(e) => {
                      e.preventDefault()
                      onToggleAgent(agent.id)
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Avatar className="h-5 w-5 border border-white/5">
                          <AvatarImage src={agent.avatar} />
                          <AvatarFallback className={cn('text-[9px] text-white font-bold', getAgentSolidColor(agent.color || ''))}>
                            {agent.name.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div
                          className={cn(
                            'absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 rounded-full border border-background ring-1 ring-background',
                            getStatusColor(agent.status)
                          )}
                        />
                      </div>
                      <span className={cn(isSelected && 'font-medium')}>{agent.name}</span>
                    </div>
                    {isSelected && <Icons.Check size={12} className="text-blue-600 dark:text-blue-400" />}
                  </DropdownMenuItem>
                )
              })}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="h-6 w-[1px] bg-border/40 mx-1" />

      {/* Context Title */}
      <div className="flex flex-col justify-center gap-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold leading-none">{title}</span>
          {subtitle && (
            <Badge
              variant="secondary"
              className="text-[10px] px-1.5 h-4 font-normal text-muted-foreground bg-muted/50 hover:bg-muted/50 border-transparent"
            >
              {subtitle}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}
