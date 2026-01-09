import { Icons } from '@nexus/icons'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
} from '../../index'
import { Processes } from './Processes'

interface ActivityProps {
  isThinking: boolean
}

export function Activity({ isThinking }: ActivityProps) {
  return (
    <div className="space-y-2 h-full flex flex-col">
      <Accordion type="multiple" defaultValue={['memory', 'current']} className="w-full space-y-2 flex-1">
        {/* Active AI Memory (Active Knowledge) */}
        <AccordionItem value="memory" className="border rounded-xl px-2 bg-primary/5 border-primary/20 shadow-sm overflow-hidden">
          <AccordionTrigger className="py-2.5 text-xs hover:no-underline font-semibold text-primary">
            <div className="flex items-center gap-2 min-w-0">
              <Icons.Cpu size={14} className="shrink-0" />
              <span className="truncate">Active AI Memory</span>
              <Badge variant="outline" className="text-[9px] h-3.5 border-primary/30 text-primary px-1 ml-auto shrink-0 bg-primary/10">
                Live
              </Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pb-3 px-1">
            <Processes />
          </AccordionContent>
        </AccordionItem>

        {/* Current Activity / Live Action Status */}
        <AccordionItem value="current" className="border rounded-xl px-2 bg-muted/10 border-border/50">
          <AccordionTrigger className="py-2.5 text-xs hover:no-underline font-medium">
            <div className="flex items-center gap-2 min-w-0">
              <Icons.Brain
                size={14}
                className={isThinking ? 'text-primary animate-pulse shrink-0' : 'text-muted-foreground shrink-0'}
              />
              <span className="truncate">Live Activity</span>
              {isThinking && (
                <Badge
                  variant="outline"
                  className="text-[9px] h-3.5 border-primary/50 text-primary px-1 animate-pulse ml-1 shrink-0"
                >
                  Thinking
                </Badge>
              )}
            </div>
          </AccordionTrigger>
          <AccordionContent className="pb-3 px-1">
            <div className="space-y-3 pl-2 border-l border-border/50 ml-1.5 pt-1">
              <div className="relative pb-1 min-w-0">
                <span className="absolute -left-[13px] top-1.5 h-1.5 w-1.5 rounded-full bg-blue-500/50" />
                <div className="text-[11px] text-foreground font-medium truncate">Context Analysis</div>
                <div className="text-[10px] text-muted-foreground truncate">
                  Processing active components and rules.
                </div>
              </div>

              {isThinking && (
                <div className="relative min-w-0">
                  <span className="absolute -left-[13px] top-1.5 h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  <div className="text-[11px] text-primary flex items-center gap-2 truncate">
                    <Icons.Loader2 size={10} className="animate-spin shrink-0" /> Executing Action...
                  </div>
                </div>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Activity Logs / History */}
        <AccordionItem value="history" className="border rounded-xl px-2 border-border/40 opacity-80">
          <AccordionTrigger className="py-2.5 text-xs hover:no-underline font-medium">
            <div className="flex items-center gap-2 min-w-0">
              <Icons.History size={14} className="text-muted-foreground shrink-0" />
              <span className="truncate">Activity Logs</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pb-2 px-1">
            <div className="space-y-2">
              <div className="flex items-center gap-2 bg-muted/20 p-2 rounded-lg border border-border/30 min-w-0">
                <Icons.CheckCircle2 size={12} className="text-green-500 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-medium truncate">System Initialized</div>
                  <div className="text-[9px] text-muted-foreground truncate">Engine v1.0.0 ready</div>
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
