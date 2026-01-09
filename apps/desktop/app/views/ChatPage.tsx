import { useState, useMemo, useEffect } from 'react'
import {
  MainLayout,
  ChatList,
  ChatMain,
  ChatSidebar,
  ChatHeader,
  ChatTimelineHeader,
  CommandPalette,
  UnifiedSearchBox,
  IconButton,
  IconTabs,
  Toggle
} from '@nexus/ui'
import { useChatPage, useAgents } from '@nexus/hooks'
import { CONTEXT_CONFIG, FILTER_OPTIONS } from '@nexus/config'
import { cn } from '@nexus/lib'
import { Icons } from '@nexus/icons'
import { RIGHT_PANEL_TABS } from '@nexus/config'
import { ChatSection } from '@nexus/types'

export default function ChatPage() {
  const {
    sections,
    activeSectionId,
    allMessages,
    askMessages,
    isThinking,
    activeContext,
    contextItems,
    addContextItem,
    removeContextItem,
    clearAllContext,
    handleSend,
    handleEdit,
    handleDelete,
    setExpandedItem,
    handleSectionClick,
    handleContextSelect,
    loadPreviousSection,
  } = useChatPage()

  const { agents, selectedAgentIds, toggleAgent, resetAgents } = useAgents()

  const [searchQuery, setSearchQuery] = useState('')
  const [filterSelected, setFilterSelected] = useState<string[]>([])
  const [activeRightTab, setActiveRightTab] = useState(RIGHT_PANEL_TABS[0].id)
  const [isInputFocus, setIsInputFocus] = useState(false)
  const [chatMode, setChatMode] = useState<'normal' | 'ask'>('normal')
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false)
  const [overlayItem, setOverlayItem] = useState<any>(null)

  const leftHeaderTitle = activeContext ? CONTEXT_CONFIG[activeContext].label : 'Chats'
  const leftHeaderCount = activeContext
    ? activeContext === 'ask'
      ? sections.filter((s: ChatSection) => s.contextType === 'ask' || (s.askMessages && s.askMessages.length > 0)).length
      : sections.filter((s: ChatSection) => (s.contextType || 'general') === activeContext).length
    : Object.keys(CONTEXT_CONFIG).length

  const searchResultsCount = useMemo(() => {
    if (!searchQuery) return undefined
    return sections.filter((s: ChatSection) => {
      if (activeContext && (s.contextType || 'general') !== activeContext) return false
      return s.summary?.toLowerCase().includes(searchQuery.toLowerCase())
    }).length
  }, [sections, searchQuery, activeContext])

  const mainTitle = activeContext ? CONTEXT_CONFIG[activeContext].label : 'Nexus AI'
  const mainSubtitle = activeContext ? CONTEXT_CONFIG[activeContext].description : 'Orchestrator'

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsCommandPaletteOpen(true)
      }

      // Alt+S Third Party Mode
      if (e.altKey && e.key.toLowerCase() === 's') {
        e.preventDefault()
        setChatMode((prev) => {
          const newMode = prev === 'normal' ? 'ask' : 'normal'
          setExpandedItem(null)
          return newMode
        })
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [setExpandedItem])

  const commandActions = useMemo(
    () => [
      {
        id: 'search-memory',
        label: 'Search Memory',
        icon: Icons.Brain,
        category: 'Memory',
        shortcut: 'M',
        perform: () => setActiveRightTab('Second'),
      },
      {
        id: 'toggle-focus',
        label: 'Toggle Focus Mode',
        icon: Icons.Maximize2,
        category: 'UI',
        perform: () => setIsInputFocus((prev) => !prev),
      },
      {
        id: 'toggle-ask',
        label: 'Toggle Third Party Mode',
        icon: Icons.Sparkles,
        category: 'UI',
        shortcut: 'Alt+S',
        perform: () => setChatMode((prev) => (prev === 'normal' ? 'ask' : 'normal')),
      },
      {
        id: 'model-gemini',
        label: 'Switch to Gemini',
        icon: Icons.Zap,
        category: 'Model',
        perform: () => console.log('Switched to Gemini'),
      },
      {
        id: 'model-auto',
        label: 'Switch to Auto',
        icon: Icons.MessageSquare,
        category: 'Model',
        perform: () => console.log('Switched to Auto'),
      },
    ],

    []
  )

  return (
    <div className={cn('h-full w-full', isInputFocus && 'hide-resizables')}>
      <MainLayout
        activePage="chat"
        leftPanelHeader={
          <div className="flex items-center gap-2">
            {activeContext && (
              <IconButton
                icon={Icons.ChevronLeft}
                onClick={() => handleContextSelect(null)}
                size="sm"
                variant="ghost"
                className="h-6 w-6"
              />
            )}
            <span className="font-semibold text-sm text-foreground">{leftHeaderTitle}</span>
            {leftHeaderCount > 0 && (
              <span className="flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-muted rounded-full text-[10px] text-muted-foreground font-bold border border-border/5">
                {leftHeaderCount}
              </span>
            )}
          </div>
        }
        leftPanelToolbar={
          <div className="flex-1 min-w-0">
            <UnifiedSearchBox
              placeholder={
                activeContext ? `Search in ${CONTEXT_CONFIG[activeContext].label}...` : 'Search all chats...'
              }
              query={searchQuery}
              onSearch={setSearchQuery}
              resultsCount={searchResultsCount}
              filterOptions={FILTER_OPTIONS}
              selectedFilters={filterSelected}
              onFilterChange={setFilterSelected}
            />
          </div>
        }
        leftPanelToolbarActions={
          <div className="flex items-center gap-1">
            <IconButton
              icon={Icons.RotateCw}
              onClick={() => {
                setSearchQuery('')
                setFilterSelected([])
              }}
              label="Refresh"
              size="sm"
              rounded="md"
              tooltipSide="bottom"
            />
          </div>
        }
        headerLeft={
          <div className="flex items-center gap-4">
            <ChatHeader
              allAgents={agents}
              selectedAgentIds={selectedAgentIds}
              onToggleAgent={toggleAgent}
              onResetAgents={resetAgents}
              title={mainTitle}
              subtitle={mainSubtitle}
            />
          </div>
        }
        headerCenter={
          <ChatTimelineHeader
            sections={sections}
            activeSectionId={activeSectionId}
            onSectionSelect={handleSectionClick}
          />
        }
        headerRight={
          <div className="flex items-center gap-2">
            <Toggle
              size="sm"
              pressed={chatMode === 'ask'}
              onPressedChange={(pressed: boolean) => {
                setChatMode(pressed ? 'ask' : 'normal')
                setExpandedItem(null)
              }}
              className="h-6 px-3 gap-2 !rounded-full bg-transparent border-none hover:bg-transparent data-[state=on]:bg-transparent transition-all font-bold text-[11px] text-muted-foreground hover:text-foreground data-[state=on]:text-amber-600 hover:text-amber-600"
            >
              <Icons.Sparkles
                size={12}
                className={cn('transition-all', chatMode === 'ask' ? 'fill-amber-600 text-amber-600' : 'fill-none')}
              />
              Third Party
            </Toggle>
            <div className="h-4 w-[1px] bg-border/40 mx-1" />
          </div>
        }
        rightPanelHeader={
          <IconTabs
            tabs={RIGHT_PANEL_TABS}
            activeTab={activeRightTab}
            onChange={setActiveRightTab}
            showLabelOnSelection={true}
            className="h-full"
          />
        }
        leftPanel={
          <ChatList
            sections={sections}
            activeSectionId={activeSectionId}
            onSectionClick={handleSectionClick}
            activeContext={activeContext}
            onContextSelect={handleContextSelect}
            searchQuery={searchQuery}
            onAddContext={(text, type) => addContextItem({ text, type: type as any })}
          />
        }
        rightPanel={
          <ChatSidebar
            isThinking={isThinking}
            activeTab={activeRightTab}
            messages={allMessages}
          />
        }
      >
        <ChatMain
          messages={allMessages}
          askMessages={askMessages}
          isThinking={isThinking}
          onSend={(text, attachments) => {
            const hasInteraction = contextItems.some(item => item.type === 'ask' || item.type === 'reply')
            if (hasInteraction && chatMode !== 'ask') {
              setChatMode('ask')
            }
            handleSend(text, chatMode, attachments)
          }}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onFocusChange={setIsInputFocus}
          activeTab={activeRightTab}
          onTabChange={setActiveRightTab}
          chatMode={chatMode}
          onModeChange={setChatMode}
          contextItems={contextItems}
          onAddContext={addContextItem}
          onRemoveContext={removeContextItem}
          onClearAllContext={clearAllContext}
          onExpandItem={(item) => {
          setOverlayItem(item)
        }}
          sections={sections}
          activeSectionId={activeSectionId}
          onLoadPrevious={loadPreviousSection}
        />
      </MainLayout>

      {overlayItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-background/40 backdrop-blur-sm animate-in fade-in duration-300" 
            onClick={() => setOverlayItem(null)}
          />
          <div className="relative w-full max-w-4xl h-[80vh] bg-background border border-border/40 rounded-3xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.4)] flex flex-col overflow-hidden animate-in zoom-in-95 fade-in duration-300">
            <div className="flex items-center justify-between p-6 border-b border-border/10 bg-muted/20">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Icons.FileText size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    {overlayItem.name || 'File Preview'}
                  </h3>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">
                    Content Viewer
                  </p>
                </div>
              </div>
              <IconButton
                icon={Icons.X}
                onClick={() => setOverlayItem(null)}
                size="md"
                variant="ghost"
                className="h-10 w-10 rounded-2xl hover:bg-destructive/10 hover:text-destructive transition-colors"
              />
            </div>
            <div className="flex-1 overflow-hidden p-6">
              <div className="h-full rounded-2xl bg-muted/30 border border-border/10 p-6 overflow-y-auto custom-scrollbar">
                <pre className="text-[13px] font-mono leading-relaxed text-foreground/90 whitespace-pre-wrap">
                  {overlayItem.data?.content || overlayItem.data?.code || overlayItem.content || overlayItem.name || 'No content available'}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      <CommandPalette open={isCommandPaletteOpen} onOpenChange={setIsCommandPaletteOpen} actions={commandActions} />
    </div>
  )
}
