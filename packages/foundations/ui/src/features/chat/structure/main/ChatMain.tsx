import { useState, useEffect, useRef, useCallback } from 'react'
import { Panel, PanelGroup } from 'react-resizable-panels'
import { Icons } from '@nexus/icons'
import { MOCK_CHAT_SECTIONS } from '@nexus/data'
import { Message, ChatSection, ContextItem } from '@nexus/types'
import { MediaGallery } from '../../../common/MediaGallery'
import ChatInputArea from '../../input/ChatInputArea'
import { ChatContextBar } from '../../input/components/ChatContextBar'
import { SelectionMenu } from '../../message/parts/SelectionMenu'
import { useChatMain } from '../hooks/useChatMain'
import { ChatPanel } from './ChatPanel'
import { ChipPreviewCard } from '../../input/components/ChipPreviewCard'

interface ChatMainProps {
  messages: Message[]
  askMessages?: Message[]
  isThinking: boolean
  onSend: (message: string, attachments?: any[]) => void
  onEdit?: (id: string, content: string) => void
  onDelete?: (id: string) => void
  onFocusChange?: (isFocus: boolean) => void
  contextItems?: ContextItem[]
  onAddContext?: (item: Omit<ContextItem, 'id' | 'timestamp'>) => void
  onRemoveContext?: (id: string) => void
  onClearAllContext?: () => void
  onExpandItem?: (item: any) => void
  sections?: ChatSection[]
  activeSectionId?: string
  onLoadPrevious?: () => boolean
  activeTab?: string
  onTabChange?: (tab: string) => void
  chatMode?: 'normal' | 'ask'
  onModeChange?: (mode: 'normal' | 'ask') => void
}

export default function ChatMain(props: ChatMainProps) {
  const {
    messages,
    askMessages = [],
    isThinking,
    onSend,
    onEdit,
    onDelete,
    onFocusChange,
    chatMode = 'normal',
    onModeChange,
    contextItems = [],
    onAddContext,
    onRemoveContext,
    onClearAllContext,
    onExpandItem,
    sections = MOCK_CHAT_SECTIONS,
    activeSectionId: externalActiveSectionId,
  } = props

  const WINDOW_SIZE = 50
  const [displayLimit, setDisplayLimit] = useState(WINDOW_SIZE)
  const [askDisplayLimit, setAskDisplayLimit] = useState(WINDOW_SIZE)

  const mainChat = useChatMain({
    messages,
    onAddContext,
    onClearAllContext,
    onExpandItem,
    onModeChange,
    onFocusChange,
    containerId: 'chat-messages-viewport',
    displayLimit,
    setDisplayLimit,
    WINDOW_SIZE
  })

  const askChat = useChatMain({
    messages: askMessages,
    onAddContext,
    onClearAllContext,
    onExpandItem,
    onModeChange,
    onFocusChange,
    containerId: 'ask-messages-viewport',
    displayLimit: askDisplayLimit,
    setDisplayLimit: setAskDisplayLimit,
    WINDOW_SIZE
  })

  const handleMainHighlightClick = useCallback((id: string) => {
    // Scroll in Ask Panel if it exists, or open it
    if (chatMode !== 'ask') onModeChange?.('ask');
    setTimeout(() => askChat.scrollToId(id), 150);
  }, [chatMode, onModeChange, askChat]);

  const handleAskHighlightClick = useCallback((id: string) => {
    // Scroll in Main Panel
    mainChat.scrollToId(id);
  }, [mainChat]);

  const hasMore = messages.length > displayLimit
  const hasMoreAsk = askMessages.length > askDisplayLimit

  useEffect(() => {
    if (messages.length > 0) {
      const timer = setTimeout(() => {
        mainChat.virtuosoRef.current?.scrollToIndex({
          index: mainChat.virtualData.length - 1,
          behavior: 'auto',
          align: 'end',
        })
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [messages.length, mainChat.virtualData.length, mainChat.virtuosoRef])

  useEffect(() => {
    if (askMessages.length > 0) {
      const timer = setTimeout(() => {
        askChat.virtuosoRef.current?.scrollToIndex({
          index: askChat.virtualData.length - 1,
          behavior: 'auto',
          align: 'end',
        })
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [askMessages.length, askChat.virtualData.length, askChat.virtuosoRef])

  const lastScrolledId = useRef<string | null>(null)
  useEffect(() => {
    if (externalActiveSectionId && externalActiveSectionId !== lastScrolledId.current) {
      const section = sections.find((s) => s.id === externalActiveSectionId)
      if (section && section.messages.length > 0) {
        mainChat.scrollToId(section.messages[0].id)
        lastScrolledId.current = externalActiveSectionId
      }
    }
  }, [externalActiveSectionId, sections, mainChat.scrollToId])

  const handleAskWithCheck = useCallback((text: string) => {
    const hasInteraction = contextItems.some((item) => item.type === 'ask' || item.type === 'reply')
    if (hasInteraction) return
    mainChat.handleAskTrigger(text)
    window.dispatchEvent(new CustomEvent('focus-chat-input'))
  }, [contextItems, mainChat.handleAskTrigger]);

  const handleReplyWithCheck = useCallback((id: string) => {
    const hasInteraction = contextItems.some((item) => item.type === 'ask' || item.type === 'reply')
    if (hasInteraction) return
    mainChat.handleReply(id)
    window.dispatchEvent(new CustomEvent('focus-chat-input'))
  }, [contextItems, mainChat.handleReply]);

  return (
    <div className="h-full flex flex-col overflow-hidden relative mx-1">
      <PanelGroup direction="vertical" className="h-full">
        <Panel id="chat-content-panel" defaultSize={80} minSize={20} className="flex flex-col relative min-h-0">
          <div className="flex-1 flex flex-col relative min-h-0">
            <div className="flex h-full w-full overflow-hidden">
              {/* Main Chat Panel */}
              <ChatPanel
          className={chatMode === 'ask' ? "w-[65%] transition-all duration-300" : "w-full transition-all duration-300"}
          messages={messages}
          isThinking={isThinking && chatMode !== 'ask'}
          hasMore={hasMore}
          virtualData={mainChat.virtualData}
          virtuosoRef={mainChat.virtuosoRef}
          setViewport={mainChat.setViewport}
          isHistoryLoading={mainChat.isHistoryLoading}
          setDisplayLimit={setDisplayLimit}
          WINDOW_SIZE={WINDOW_SIZE}
          showScrollButton={mainChat.showScrollButton}
          setShowScrollButton={mainChat.setShowScrollButton}
          handleAskTrigger={handleAskWithCheck}
          handleReply={handleReplyWithCheck}
          handleAttachmentClick={mainChat.handleAttachmentClick}
          onEdit={onEdit}
          onDelete={onDelete}
          onExpandItem={onExpandItem}
          emptyIcon={Icons.Archive}
          isAskMode={false}
          scrollToId={mainChat.scrollToId}
          highlightedId={mainChat.highlightedId}
          onHighlightClick={handleMainHighlightClick}
          viewport={mainChat.viewport}
        />

              {chatMode === 'ask' && (
                <>
                  {/* Vertical Divider */}
                  <div className="flex items-center justify-center w-px h-[80%] my-auto bg-border/50" />

                  {/* Third Party Chat Panel */}
                  <ChatPanel
                    className="w-[35%] bg-transparent"
                    messages={askMessages}
                    isThinking={isThinking}
                    hasMore={hasMoreAsk}
                    virtualData={askChat.virtualData}
                    virtuosoRef={askChat.virtuosoRef}
                    setViewport={askChat.setViewport}
                    isHistoryLoading={askChat.isHistoryLoading}
                    setDisplayLimit={setAskDisplayLimit}
                    WINDOW_SIZE={WINDOW_SIZE}
                    showScrollButton={askChat.showScrollButton}
                    setShowScrollButton={askChat.setShowScrollButton}
                    handleAskTrigger={handleAskWithCheck}
                    handleReply={handleReplyWithCheck}
                    handleAttachmentClick={askChat.handleAttachmentClick}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onExpandItem={onExpandItem}
                    isAskMode={true}
                    emptyIcon={Icons.Sparkles}
                    scrollToId={askChat.scrollToId}
                    onReferenceClick={mainChat.scrollToId}
                    highlightedId={askChat.highlightedId}
                    onHighlightClick={handleAskHighlightClick}
                    viewport={askChat.viewport}
                  />
                </>
              )}
            </div>

            {contextItems.length > 0 && (
              <div className="shrink-0 pb-2 px-4">
                <ChatContextBar
                  items={contextItems}
                  onRemoveItem={(id) => onRemoveContext?.(id)}
                  onClearAll={() => onClearAllContext?.()}
                />
              </div>
            )}
          </div>
        </Panel>

        <Panel id="chat-input-panel" defaultSize={20} minSize={12} className="flex flex-col shrink-0">
          <ChatInputArea
            onSend={(text, attachments) => onSend(text, attachments)}
            isThinking={isThinking}
            onFocusChange={mainChat.handleLocalFocusChange}
            chatMode={chatMode}
          />
        </Panel>
      </PanelGroup>

      <SelectionMenu
        isVisible={mainChat.selectionMenu.isVisible}
        pos={mainChat.selectionMenu.pos}
        onAsk={() => {
          const text = window.getSelection()?.toString() || ''
          if (text.trim()) {
            handleAskWithCheck(text)
            mainChat.setSelectionMenu((prev) => ({ ...prev, isVisible: false }))
            window.getSelection()?.removeAllRanges()
          }
        }}
      />

      <MediaGallery
        isOpen={mainChat.previewState.isOpen || askChat.previewState.isOpen}
        images={mainChat.previewState.isOpen ? mainChat.previewState.images : askChat.previewState.images}
        currentIndex={mainChat.previewState.isOpen ? mainChat.previewState.currentIndex : askChat.previewState.currentIndex}
        onClose={() => {
          mainChat.setPreviewState((prev) => ({ ...prev, isOpen: false }))
          askChat.setPreviewState((prev) => ({ ...prev, isOpen: false }))
        }}
        onIndexChange={(index) => {
          if (mainChat.previewState.isOpen) mainChat.setPreviewState((prev) => ({ ...prev, currentIndex: index }))
          else askChat.setPreviewState((prev) => ({ ...prev, currentIndex: index }))
        }}
        onAddToContext={(img) => {
          onAddContext?.({
            type: 'image' as any,
            text: img.name,
            data: { url: img.preview, name: img.name },
          })
          mainChat.setPreviewState((prev) => ({ ...prev, isOpen: false }))
          askChat.setPreviewState((prev) => ({ ...prev, isOpen: false }))
          window.dispatchEvent(new CustomEvent('focus-chat-input'))
        }}
      />

      {mainChat.activeChip && (
        <ChipPreviewCard
          activeChip={mainChat.activeChip}
          onClose={() => mainChat.setActiveChip(null)}
          onUpdateTitle={mainChat.activeChip.onUpdateTitle}
          onUpdateContent={mainChat.activeChip.onUpdateContent}
          editable={mainChat.activeChip.editable}
        />
      )}
    </div>
  )
}
