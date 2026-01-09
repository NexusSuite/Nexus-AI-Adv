import { Message } from '@nexus/types'
import { Icons } from '@nexus/icons'
import { MessageList } from './MessageList'
import { ScrollToBottomButton } from './ScrollToBottomButton'
import { ChatTimeline } from '../../timeline/ChatTimeline'
import { cn } from '@nexus/lib'

interface ChatPanelProps {
  messages: Message[]
  isThinking: boolean
  hasMore: boolean
  virtualData: any[]
  virtuosoRef: any
  setViewport: (v: any) => void
  isHistoryLoading: boolean
  setDisplayLimit: (limit: number | ((prev: number) => number)) => void
  WINDOW_SIZE: number
  showScrollButton: boolean
  setShowScrollButton: (show: boolean) => void
  handleAskTrigger: (text: string) => void
  handleReply: (id: string) => void
  handleAttachmentClick: (attachment: any) => void
  onEdit?: (id: string, content: string) => void
  onDelete?: (id: string) => void
  onExpandItem?: (item: any) => void
  isAskMode?: boolean
  emptyIcon?: any
  className?: string
  scrollToId?: (id: string) => void
  onReferenceClick?: (id: string) => void
  highlightedId?: string | null
  onHighlightClick?: (id: string) => void
  viewport?: any
}

export function ChatPanel({
  messages,
  isThinking,
  hasMore,
  virtualData,
  virtuosoRef,
  setViewport,
  isHistoryLoading,
  setDisplayLimit,
  WINDOW_SIZE,
  showScrollButton,
  setShowScrollButton,
  handleAskTrigger,
  handleReply,
  handleAttachmentClick,
  onEdit,
  onDelete,
  onExpandItem,
  isAskMode = false,
  emptyIcon: EmptyIcon = Icons.Archive,
  className,
  scrollToId,
  onReferenceClick,
  highlightedId,
  onHighlightClick,
  viewport
}: ChatPanelProps) {
  return (
    <div className={cn("flex flex-col relative min-h-0", className)}>
      {!isAskMode && scrollToId && (
        <ChatTimeline messages={messages} viewportRef={{ current: viewport } as any} onScrollTo={scrollToId} />
      )}
      
      <div className="flex-1 w-full relative">
        {virtualData.length === 0 && !isThinking ? (
          <div className="flex items-center justify-center min-h-[50vh]">
            <EmptyIcon size={48} className="text-muted-foreground/20" />
          </div>
        ) : (
          <MessageList
            virtuosoRef={virtuosoRef}
            setViewport={setViewport}
            virtualData={virtualData}
            messages={messages}
            isThinking={isThinking}
            hasMore={hasMore}
            isHistoryLoading={isHistoryLoading}
            setDisplayLimit={setDisplayLimit}
            WINDOW_SIZE={WINDOW_SIZE}
            setShowScrollButton={setShowScrollButton}
            handleAskTrigger={handleAskTrigger}
            handleReply={handleReply}
            handleAttachmentClick={handleAttachmentClick}
            onEdit={onEdit}
            onDelete={onDelete}
            onExpandItem={onExpandItem}
            isAskMode={isAskMode}
            onReferenceClick={onReferenceClick || scrollToId}
            highlightedId={highlightedId}
            onHighlightClick={onHighlightClick}
          />
        )}
      </div>

      <ScrollToBottomButton
        visible={showScrollButton}
        onClick={() =>
          virtuosoRef.current?.scrollToIndex({
            index: virtualData.length - 1,
            behavior: 'smooth',
            align: 'end',
          })
        }
      />
    </div>
  )
}
