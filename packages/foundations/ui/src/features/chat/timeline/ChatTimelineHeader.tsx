import { useState, useMemo } from 'react'
import { Icons } from '@nexus/icons'
import { Popover, PopoverContent, PopoverTrigger, ScrollArea } from '../../../index'
import { cn } from '@nexus/lib'
import { ChatSection } from '@nexus/types'
import { CONTEXT_CONFIG } from '@nexus/config'

interface ChatTimelineHeaderProps {
  sections: ChatSection[]
  activeSectionId?: string
  onSectionSelect: (id: string) => void
}

export function ChatTimelineHeader({ sections, activeSectionId, onSectionSelect }: ChatTimelineHeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const activeSection = useMemo(
    () => sections.find((s) => s.id === activeSectionId) || sections[sections.length - 1],
    [sections, activeSectionId]
  )

  const filteredSections = useMemo(() => {
    if (!searchQuery) return sections
    const q = searchQuery.toLowerCase()
    return sections.filter(
      (s) => s.summary?.toLowerCase().includes(q) || s.tags?.some((t) => t.toLowerCase().includes(q))
    )
  }, [sections, searchQuery])

  return (
    <div className="flex items-center justify-center">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <button className="h-6 flex items-center gap-2.5 px-3 bg-transparent border-none rounded-full group select-none text-muted-foreground hover:text-blue-600 data-[state=open]:text-blue-600">
            <Icons.History size={13} />
            <div className="flex flex-col items-start min-w-0">
              <h2 className="text-[11px] font-bold truncate max-w-[180px]">
                {activeSection?.summary || 'Project Overview'}
              </h2>
            </div>
            <Icons.ChevronDown size={12} className={cn('transition-transform duration-300', isOpen && 'rotate-180')} />
          </button>
        </PopoverTrigger>

        <PopoverContent
          className="w-80 p-0 bg-background/95 backdrop-blur-xl border-border/40 rounded-2xl shadow-2xl overflow-hidden mt-2"
          align="center"
          sideOffset={8}
        >
          <div className="p-3 border-b border-border/40 bg-muted/20">
            <div className="relative">
              <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50" size={14} />

              <input
                className="w-full bg-background border border-border/40 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                placeholder="Search history..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </div>
          </div>

          <ScrollArea className="max-h-72">
            <div className="p-1.5 space-y-1">
              {filteredSections.length > 0 ? (
                filteredSections.map((section) => {
                  const isActive = section.id === activeSectionId
                  const config = section.contextType ? CONTEXT_CONFIG[section.contextType] : null

                  return (
                    <button
                      key={section.id}
                      onClick={() => {
                        onSectionSelect(section.id)
                        setIsOpen(false)
                      }}
                      className={cn(
                        'w-full flex items-start gap-3 p-2.5 rounded-xl transition-all text-left group',
                        isActive ? 'bg-primary/10 border-primary/20' : 'hover:bg-muted/50 border-transparent'
                      )}
                    >
                      <div
                        className={cn(
                          'w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm',
                          isActive ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                        )}
                      >
                        {config?.icon ? <config.icon size={16} /> : <Icons.Hash size={16} />}
                      </div>
                      <div className="flex-1 min-w-0 py-0.5">
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <span
                            className={cn(
                              'text-xs font-bold truncate',
                              isActive ? 'text-primary' : 'text-foreground/80'
                            )}
                          >
                            {section.summary}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {section.tags?.slice(0, 2).map((tag, i) => (
                            <span
                              key={i}
                              className="text-[9px] font-bold uppercase tracking-tight text-muted-foreground/60 px-1.5 py-0.5 bg-muted/50 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>
                  )
                })
              ) : (
                <div className="py-8 text-center px-4">
                  <p className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-widest">No results</p>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-3 bg-muted/20 border-t border-border/40 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-tight">
              <Icons.Calendar size={12} />
              <span>History</span>
            </div>
            <button className="text-[10px] font-bold text-primary hover:underline uppercase tracking-tight">
              Archive
            </button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
