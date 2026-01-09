import { useState } from 'react'
import { Icons } from '@nexus/icons'
import { Button, ScrollArea } from '../../../../index'
import { ChatSection } from '@nexus/types'
import { ExplorerItem } from '../../../common/ExplorerItem'
import { ContextType, CONTEXT_CONFIG } from '@nexus/config'
import { useChatList } from '@nexus/hooks'

interface ChatListProps {
  sections?: ChatSection[]
  activeSectionId?: string
  onSectionClick?: (sectionId: string) => void
  activeContext?: ContextType | null
  onContextSelect?: (ctx: ContextType | null) => void
  searchQuery?: string
  onAddContext?: (text: string, type: string) => void
}

export function ChatList({
  sections = [],
  activeSectionId,
  onSectionClick,
  activeContext = null,
  onContextSelect,
  searchQuery = '',
  onAddContext,
}: ChatListProps) {
  const { view, groupedSections, contextCounts } = useChatList({
    sections,
    activeContext,
    searchQuery,
  })

  // Pagination for sections within context
  const SECTIONS_PER_PAGE = 8
  const [visibleCount, setVisibleCount] = useState<Record<string, number>>({})

  const handleLoadMore = (groupLabel: string) => {
    setVisibleCount((prev: Record<string, number>) => ({
      ...prev,
      [groupLabel]: (prev[groupLabel] || SECTIONS_PER_PAGE) + SECTIONS_PER_PAGE
    }))
  }

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1">
        <div className="space-y-3 block p-3 text-left">
          {view === 'root' && (
            <div className="grid grid-cols-1 gap-2 animate-in slide-in-from-left-4 fade-in duration-300">
              {(Object.keys(CONTEXT_CONFIG) as ContextType[]).map((ctx) => {
                const config = CONTEXT_CONFIG[ctx]
                const count = contextCounts[ctx] || 0

                return (
                  <ExplorerItem
                    key={ctx}
                    title={config.label}
                    description={config.description}
                    icon={config.icon}
                    iconColor={config.color}
                    count={count}
                    onClick={() => onContextSelect?.(ctx)}
                    onSendToChat={() => onAddContext?.(config.label, 'share')}
                  />
                )
              })}
            </div>
          )}

          {(view === 'detail' || view === 'global-search') && (
            <div className="animate-in slide-in-from-right-8 fade-in duration-300 space-y-4">
              {groupedSections.length === 0 ? (
                <div className="text-center py-12 opacity-50">
                  <div className="bg-muted/30 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icons.Archive size={20} />
                  </div>
                  <p className="text-sm">{searchQuery ? 'No matching chats found' : 'No chats yet'}</p>
                </div>
              ) : (
                groupedSections.map((group) => {
                  const limit = visibleCount[group.label] || SECTIONS_PER_PAGE
                  const visibleItems = group.items.slice(0, limit)
                  const hasMore = group.items.length > limit

                  return (
                    <div key={group.label} className="space-y-1">
                      <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider pl-1 mb-2 mt-3 first:mt-0">
                        {group.label}
                      </h4>
                      <div className="space-y-1">
                        {visibleItems.map((section) => (
                          <ExplorerItem
                            key={section.id}
                            title={section.summary || 'Untitled Section'}
                            tags={section.tags}
                            selected={activeSectionId === section.id}
                            onClick={() => onSectionClick?.(section.id)}
                            className="py-2"
                            description={
                              view === 'global-search'
                                ? CONTEXT_CONFIG[section.contextType || 'general']?.label
                                : undefined
                            }
                            onSendToChat={() => onAddContext?.(section.summary || 'Untitled Section', 'share')}
                            actions={
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-5 w-5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/50"
                              >
                                <Icons.MoreHorizontal size={12} />
                              </Button>
                            }
                          />
                        ))}

                        {hasMore && (
                          <button
                            onClick={() => handleLoadMore(group.label)}
                            className="w-full py-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 hover:text-primary transition-colors mt-2"
                          >
                            Load More Conversations ({group.items.length - limit} remaining)
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
