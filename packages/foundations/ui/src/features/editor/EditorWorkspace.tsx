import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { Activity } from '../workspace/Activity'
import { Processes } from '../workspace/Processes'
import { Watcher } from '../workspace/Watcher'
import { Tasks } from '../workspace/Tasks'
import { Plan } from '../workspace/Plan'
import { Walkthrough } from '../workspace/Walkthrough'
import { Tooltip, TooltipTrigger, TooltipContent, Button } from '../../index'

/* Props updated to receive state from EditorPage */
interface EditorWorkspaceProps {
  isThinking?: boolean
  activeTab: string
  onToolSelect: (toolId: string) => void
  tools: { id: string; icon: any; label: string }[]
}

export function EditorWorkspace({ isThinking = false, activeTab, onToolSelect, tools }: EditorWorkspaceProps) {
  const renderContent = () => {
    switch (activeTab) {
      case 'Activity':
        return <Activity isThinking={isThinking} />
      case 'Tasks':
        return <Tasks />
      case 'Plan':
        return <Plan />
      case 'Walkthrough':
        return <Walkthrough />
      case 'Processes':
        return <Processes />
      case 'Watcher':
        return <Watcher />
      default:
        return (
          <div className="flex items-center justify-center h-full text-muted-foreground opacity-20">
            Select a tool or file
          </div>
        )
    }
  }

  return (
    <div className="flex flex-row bg-background h-full overflow-hidden">
      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden relative bg-background">
        <div className="h-full w-full overflow-y-auto p-6 animate-in fade-in duration-200">
          <div className="max-w-4xl mx-auto h-full">{renderContent()}</div>
        </div>
      </div>

      {/* Right Icon Rail (Tools) */}
      <div className="w-10 flex flex-col items-center py-2 border-l border-border gap-2 z-10">
        {tools.map((tool) => {
          const Icon = tool.icon
          const isActive = activeTab === tool.id || activeTab.startsWith(tool.id)

          return (
            <Tooltip key={tool.id}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onToolSelect(tool.id)}
                  className={cn(
                    'h-8 w-8 rounded-md transition-all relative',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-background/80'
                  )}
                >
                  <Icon size={16} />
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-3 bg-primary/40 rounded-full" />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">{tool.label}</TooltipContent>
            </Tooltip>
          )
        })}
      </div>
    </div>
  )
}
