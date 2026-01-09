import { Virtuoso } from 'react-virtuoso'
import { Button, TooltipProvider } from '../../../../index'
import { Icons } from '@nexus/icons'
import ChatBubble from '../../message/ChatBubble'
import { DateSeparator } from '../../message/parts/DateSeparator'
import { Message, Attachment, Block } from '@nexus/types'
import { cn } from '@nexus/lib'

interface MessageListProps {
  virtuosoRef: any
  setViewport: (ref: HTMLElement | null) => void
  virtualData: any[]
  messages: Message[]
  isThinking: boolean
  hasMore: boolean
  isHistoryLoading: boolean
  setDisplayLimit: (limit: number | ((prev: number) => number)) => void
  WINDOW_SIZE: number
  setShowScrollButton: (show: boolean) => void
  handleAskTrigger: (text: string) => void
  handleReply: (id: string) => void
  handleAttachmentClick: (attachment: Attachment | Block, allImages?: (Attachment | Block)[]) => void
  onReferenceClick?: (id: string) => void
  onEdit?: (id: string, content: string) => void
  onDelete?: (id: string) => void
  onExpandItem?: (item: any) => void
  isAskMode?: boolean
  highlightedId?: string | null
  onHighlightClick?: (targetMessageId: string) => void
}

export function MessageList({
  virtuosoRef,
  setViewport,
  virtualData,
  messages,
  isThinking,
  hasMore,
  isHistoryLoading,
  setDisplayLimit,
  WINDOW_SIZE,
  setShowScrollButton,
  handleAskTrigger,
  handleReply,
  handleAttachmentClick,
  onReferenceClick,
  onEdit,
  onDelete,
  onExpandItem,
  isAskMode = false,
  highlightedId,
  onHighlightClick,
}: MessageListProps) {
  return (
    <TooltipProvider>
      <Virtuoso
        ref={virtuosoRef}
        scrollerRef={(ref) => setViewport(ref as HTMLElement)}
        data={virtualData}
        initialTopMostItemIndex={virtualData.length - 1}
        followOutput={(isAtBottom) => {
          if (isAtBottom) return 'smooth'
          return false
        }}
        alignToBottom={false}
        overscan={400}
        className="h-full w-full custom-scrollbar"
        id={isAskMode ? "ask-messages-viewport" : "chat-messages-viewport"}
        atBottomStateChange={(atBottom) => setShowScrollButton(!atBottom)}
        startReached={() => {
          if (isHistoryLoading || !hasMore) return
          setDisplayLimit(prev => prev + WINDOW_SIZE)
        }}
        components={{
          Header: () => (
            <div className="flex flex-col items-center justify-center p-2 pt-4">
              {hasMore && !isHistoryLoading && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setDisplayLimit(prev => prev + WINDOW_SIZE)}
                  className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/60 hover:text-primary transition-colors"
                >
                  Load Previous Messages
                </Button>
              )}
              {isHistoryLoading && (
                <div className="p-4 flex items-center gap-2 text-muted-foreground/40 text-[10px] uppercase font-bold tracking-widest animate-pulse">
                  <Icons.RotateCw className="w-3 h-3 animate-spin" />
                  Retrieving Context...
                </div>
              )}
            </div>
          ),

          Footer: () =>
            isThinking ? (
              <div className={cn("p-4 mx-auto", isAskMode ? "max-w-full" : "max-w-3xl")}>
                <ChatBubble
                  id="thinking"
                  role="assistant"
                  content=""
                  isThinking={true}
                  agentId="nexus-core"
                  isAskMode={isAskMode}
                />
              </div>
            ) : (
              <div className="h-4" />
            ),
        }}
        itemContent={(index, item) => {
          if (item.type === 'date') {
            return <DateSeparator date={item.data} isFirst={index === 0 && !hasMore} />
          }

          const msg = item.data
          const msgIdx = messages.findIndex((m) => m.id === msg.id)
          const isLastMessage = index === virtualData.length - 1
          const prevMsg = msgIdx > 0 ? messages[msgIdx - 1] : undefined
          const isFirstInGroup = !prevMsg || prevMsg.role !== msg.role

          let status: 'sending' | 'sent' | 'delivered' | 'read' = 'sent'
          if (msg.role === 'user') {
            const nextMsg = messages[msgIdx + 1]
            if (nextMsg && nextMsg.role === 'assistant') {
              status = 'read'
            } else if (isThinking) {
              status = 'delivered'
            }
          }

          return (
            <div key={msg.id} id={`msg-${msg.id}`} className={cn("mx-auto p-4 py-2", isAskMode ? "max-w-full" : "max-w-3xl")}>
                <ChatBubble
                  id={msg.id}
                  role={msg.role}
                  content={msg.content}
                  blocks={msg.blocks as any}
                  attachments={msg.attachments}
                  metadata={msg.metadata}
                  status={status}
                  replyCount={msg.replyCount}
                  replyTargetMessageId={msg.replyTargetMessageId}
                  highlights={msg.highlights}
                  agentId={msg.role === 'assistant' ? 'nexus-core' : undefined}
                  onAskNexus={handleAskTrigger}
                  onReply={handleReply}
                  onAttachmentClick={handleAttachmentClick}
                  onReferenceClick={onReferenceClick}
                  onHighlightClick={onHighlightClick}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onExpand={(id: string, content: string) => {
                    onExpandItem?.({ content, id, role: msg.role })
                  }}
                  isAskMode={isAskMode}
                  isHighlighted={highlightedId === msg.id}
                  timestamp={msg.timestamp}
                  writingMode={msg.metadata?.writingMode as any}
                  isLast={isLastMessage}
                  isFirstInGroup={isFirstInGroup}
                />
            </div>
          )
        }}
      />
    </TooltipProvider>
  )
}
