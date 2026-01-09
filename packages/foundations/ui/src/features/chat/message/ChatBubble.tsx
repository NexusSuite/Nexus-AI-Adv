import { useState, useRef, memo, useCallback, useEffect, useMemo } from 'react'
import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { Attachment } from '@nexus/types'
import { getAgentConfig } from '@nexus/config'
import { Block, encodeMessage, CLIPBOARD_DATA_TYPE, CLIPBOARD_HTML_TYPE, CLIPBOARD_TEXT_TYPE } from '@nexus/engine'
import { AttachmentDock } from './parts/AttachmentDock'
import { MessageHeader } from './parts/MessageHeader'
import { MessageActions } from './parts/MessageActions'
import { MessageEditArea } from './parts/MessageEditArea'
import { MessageContent } from './parts/MessageContent'

interface ChatBubbleProps {
  id: string
  role: 'user' | 'assistant'
  content: string
  blocks?: Block[]
  isThinking?: boolean
  timestamp?: Date
  attachments?: Attachment[]
  agentId?: string
  metadata?: {
    reliability?: {
      fact?: number
      speculation?: number
      analysis?: number
      search?: number
    }
    tokens?: number
  }
  status?: 'sending' | 'sent' | 'delivered' | 'read'
  replyCount?: number
  replyTargetMessageId?: string
  highlights?: {
    text: string
    startIndex: number
    endIndex: number
    targetMessageId?: string
  }[]
  onAskNexus?: (text: string) => void
  onReply?: (id: string) => void
  onAttachmentClick?: (attachment: Attachment | Block, allImages?: (Attachment | Block)[]) => void
  onReferenceClick?: (messageId: string) => void
  onHighlightClick?: (targetMessageId: string) => void
  onExpand?: (id: string, content: string) => void
  onEdit?: (id: string, content: string, blocks?: Block[], attachments?: Attachment[]) => void
  onDelete?: (id: string) => void
  isFullWidth?: boolean
  isAskMode?: boolean
  isHighlighted?: boolean
  writingMode?: 'streaming' | 'chunked' | 'full'
  isLast?: boolean
  isFirstInGroup?: boolean
}

const EMPTY_ARRAY: any[] = []

const ChatBubble = memo(
  ({
    id,
    role,
    content,
    blocks = EMPTY_ARRAY,
    isThinking,
    timestamp,
    attachments = EMPTY_ARRAY,
    agentId = 'nexus-core',
    metadata,
    onReply,
    onAskNexus,
    onAttachmentClick,
    onReferenceClick,
    onHighlightClick,
    onEdit,
    onDelete,
    status,
    replyCount,
    replyTargetMessageId,
    highlights,
    isFullWidth = false,
    isAskMode = false,
    isHighlighted = false,
    writingMode = 'full',
    isLast = false,
    isFirstInGroup = true,
  }: ChatBubbleProps) => {
    const isUser = role === 'user'
    const [isExpanded, setIsExpanded] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [editContent, setEditContent] = useState(content)
    const [editBlocks, setEditBlocks] = useState<Block[]>(blocks)
    const [editAttachments, setEditAttachments] = useState<Attachment[]>(attachments)
    const [isFocusMode, setIsFocusMode] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const contentRef = useRef<HTMLDivElement>(null)
    const editorRef = useRef<any>(null)
    const TRUNCATE_LENGTH = 600
    const isLong = content.length > TRUNCATE_LENGTH
    const agentConfig = getAgentConfig(agentId)
    const hasBlocks = (blocks || []).length > 0
    const hasAttachmentsProp = (attachments || []).length > 0
    const hasAttachments = hasAttachmentsProp || hasBlocks

    // Find the first reply or ask nexus interaction to show above the bubble
    const specialInteraction = useMemo(() => {
      const allItems = [...(attachments || []), ...(blocks || [])]
      return allItems.find(item => item.type === 'reply' || item.type === 'ask' || item.type === 'labs')
    }, [attachments, blocks])

    const handleSave = useCallback(() => {
      onEdit?.(id, editContent, editBlocks, editAttachments)
      setIsEditing(false)
      setIsFocusMode(false)
    }, [id, editContent, editBlocks, editAttachments, onEdit])

    const handleCancel = useCallback(() => {
      setEditContent(content)
      setEditBlocks(blocks)
      setEditAttachments(attachments)
      setIsEditing(false)
      setIsFocusMode(false)
    }, [content, blocks, attachments])

    const handleEditStart = useCallback(() => {
      setEditContent(content)
      setEditBlocks(blocks)
      setEditAttachments(attachments)
      setIsEditing(true)
    }, [content, blocks, attachments])

    const handleRemoveItem = useCallback((itemId: string) => {
      setEditBlocks((prev) => prev.filter((b) => b.id !== itemId))
      setEditAttachments((prev) => prev.filter((a) => a.id !== itemId))
    }, [])

    // Sync editor state only when entering edit mode or when props change and we are NOT editing
    useEffect(() => {
      if (!isEditing) {
        setEditContent(content)
        setEditBlocks(blocks || [])
        setEditAttachments(attachments || [])
      }
    }, [content, blocks, attachments, isEditing])

    // Clean up content by removing block markers
    const cleanedContent = useMemo(() => {
      if (!content) return ''
      // Remove patterns like [filename.ext][chip:type](ref:id)
      return content.replace(/\[.*?\]\[chip:.*?\]\(ref:.*?\)/g, '').trim()
    }, [content])

    useEffect(() => {
      if (!isEditing) return

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.ctrlKey && e.key === '0') {
          e.preventDefault()
          e.stopImmediatePropagation()
          setIsFocusMode((prev) => !prev)
        }
        if (e.key === 'Escape' && !isFocusMode) {
          handleCancel()
        }
      }

      window.addEventListener('keydown', handleKeyDown, true)
      return () => window.removeEventListener('keydown', handleKeyDown, true)
    }, [isEditing, isFocusMode, handleCancel])

    const handleCopy = async (e?: React.MouseEvent) => {
      e?.stopPropagation()
      const result = encodeMessage({
        id,
        role,
        content: content || '',
        blocks: blocks || [],
        createdAt: timestamp || new Date(),
        status: 'sent',
        sectionId: 'current',
      } as any)

      try {
        if (typeof window !== 'undefined' && navigator.clipboard) {
          if (window.ClipboardItem) {
            try {
              const item = new ClipboardItem({
                [CLIPBOARD_TEXT_TYPE]: new Blob([result.text], { type: CLIPBOARD_TEXT_TYPE }),
                [CLIPBOARD_HTML_TYPE]: new Blob([result.html], { type: CLIPBOARD_HTML_TYPE }),
                [CLIPBOARD_DATA_TYPE]: new Blob([result.data], { type: CLIPBOARD_DATA_TYPE }),
              })
              await navigator.clipboard.write([item])
              return
            } catch (richError) {
              console.warn('Rich copy failed, falling back to text only', richError)
            }
          }
          await navigator.clipboard.writeText(result.text)
        } else {
          throw new Error('Clipboard API not available')
        }
      } catch (err) {
        console.error('All clipboard APIs failed', err)
      }
    }

    if (isThinking) {
      return (
        <div className="flex flex-row items-start gap-4 mb-6 pl-2 pr-4 w-full">
          <MessageHeader role="assistant" isUser={false} agentId={agentId} agentName={agentConfig.name} />
          <div className="flex flex-col gap-1.5 items-start">
            <div className="flex items-center gap-1.5 px-5 py-3.5 rounded-2xl bg-muted/10 border border-border/20">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="w-1.5 h-1.5 rounded-full bg-primary/30 animate-pulse"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </div>
          </div>
        </div>
      )
    }

    const truncatedContent = isLong && !isExpanded ? cleanedContent.slice(0, TRUNCATE_LENGTH) : cleanedContent
    const dateObj = timestamp instanceof Date ? timestamp : typeof timestamp === 'string' ? new Date(timestamp) : null
    const displayTime =
      dateObj && !isNaN(dateObj.getTime())
        ? dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : 'Now'

    return (
      <div
        id={`message-${id}`}
        className={cn(
          'group flex flex-col gap-1.5 w-full px-4 mb-2',
          isUser ? 'items-end pr-2' : 'items-start pl-2',
          isFirstInGroup && 'mt-3'
        )}
      >
        {isFirstInGroup && (
          <MessageHeader
            role={role}
            isUser={isUser}
            agentId={agentId}
            agentName={agentConfig.name}
            metadata={metadata}
          />
        )}

        <div className={cn('flex items-start w-full', isUser ? 'justify-end' : 'justify-start')}>
          <div
            className={cn(
              'flex flex-col gap-2 message-bubble-container',
              isUser ? 'items-end' : 'items-start',
              isLong || isFullWidth ? 'max-w-full w-full' : 'max-w-[85%] min-w-[320px] w-fit'
            )}
          >
            {specialInteraction && (
              <div className={cn(
                "mb-1 flex flex-col gap-1 w-full max-w-[85%] min-w-[320px]",
                isUser ? "items-end" : "items-start"
              )}>
                <div 
                  onClick={(e) => {
                    e.stopPropagation()
                    const si = specialInteraction as any
                    const messageId =
                      ('displayMode' in si ? si.data?.messageId : si.payload?.sourceMessageId || si.payload?.messageId) ||
                      si.messageId ||
                      si.id
                    
                    if (messageId && (si.type === 'reply' || si.type === 'ask' || si.type === 'labs')) {
                      onReferenceClick?.(messageId)
                    } else if (onAttachmentClick) {
                      onAttachmentClick(specialInteraction)
                    }
                  }}
                  className={cn(
                    "px-3 py-2 rounded-xl bg-muted/20 border border-border/30 flex items-center gap-2 cursor-pointer hover:bg-muted/30 transition-colors max-w-[90%]",
                    isUser ? "flex-row-reverse ml-auto" : "flex-row mr-auto"
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-primary/10 text-primary/80 shrink-0 border border-primary/15",
                      isUser ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    {specialInteraction.type === 'reply' ? <Icons.Reply size={10} /> : <Icons.Brain size={10} />}
                    <span className="text-[9px] font-black uppercase tracking-tighter">
                      {specialInteraction.type === 'reply' ? 'REPLY' : 'ASK'}
                    </span>
                  </div>

                  {/* Content Preview */}
                  <div className={cn(
                    "text-[11px] font-medium line-clamp-1 text-muted-foreground/80 flex-1 truncate",
                    isUser ? "text-right" : "text-left"
                  )}>
                    {(() => {
                      const si = specialInteraction as any
                      const text = si.data?.contentPreview || 
                                 si.data?.text || 
                                 si.content || 
                                 si.name ||
                                 'Referenced message'
                      return text
                    })()}
                  </div>
                </div>
              </div>
            )}

            <div
              ref={contentRef}
              className={cn(
                'relative w-full rounded-2xl text-[13px] leading-relaxed select-text border transition-all duration-500',
                isUser
                  ? 'bg-primary/5 text-foreground border-primary/10'
                  : 'bg-muted/10 text-foreground border-border/30',
                isHighlighted && 'ring-1 ring-primary/40 ring-offset-1 ring-offset-background bg-primary/5 shadow-sm z-20 border-primary/20'
              )}
            >
              <div className="px-4 pt-3 pb-2 flex flex-col gap-2.5">
                {isEditing ? (
                  <MessageEditArea
                    isFocusMode={isFocusMode}
                    setIsFocusMode={setIsFocusMode}
                    editContent={editContent}
                    setEditContent={setEditContent}
                    handleSave={handleSave}
                    handleCancel={handleCancel}
                    isMenuOpen={isMenuOpen}
                    setIsMenuOpen={setIsMenuOpen}
                    editorRef={editorRef}
                  />
                ) : (
                  <MessageContent
                    content={truncatedContent}
                    blocks={blocks}
                    hasBlocks={hasBlocks}
                    isUser={isUser}
                    isLong={isLong}
                    isExpanded={isExpanded}
                    setIsExpanded={setIsExpanded}
                    onAttachmentClick={onAttachmentClick}
                    onHighlightClick={onHighlightClick}
                    highlights={highlights}
                    writingMode={writingMode}
                    TRUNCATE_LENGTH={TRUNCATE_LENGTH}
                  />
                )}

                {replyCount !== undefined && replyCount > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onHighlightClick?.(replyTargetMessageId || id)
                    }}
                    className={cn(
                      "absolute -right-2 -top-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow-md hover:scale-105 transition-transform z-10",
                      isUser ? "right-auto -left-2" : ""
                    )}
                  >
                    <Icons.MessageSquare size={10} />
                    {replyCount}
                  </button>
                )}

                <MessageActions
                  id={id}
                  isUser={isUser}
                  isEditing={isEditing}
                  isFocusMode={isFocusMode}
                  isMenuOpen={isMenuOpen}
                  setIsMenuOpen={setIsMenuOpen}
                  isFirstInGroup={isFirstInGroup}
                  onReply={onReply}
                  onAskNexus={onAskNexus}
                  isAskMode={isAskMode}
                  content={content}
                  onEdit={handleEditStart}
                  onDelete={onDelete}
                  handleCopy={handleCopy}
                  handleSave={handleSave}
                  handleCancel={handleCancel}
                  displayTime={displayTime}
                  status={status}
                />
              </div>
            </div>

            {(hasAttachments || isEditing) && (
              <div className={cn(
                'mt-1 transition-all duration-300',
                isLong || isFullWidth ? 'w-full' : 'w-[320px]'
              )}>
                <AttachmentDock
                  attachments={isEditing ? editAttachments : attachments}
                  blocks={isEditing ? editBlocks : blocks}
                  isUser={isUser}
                  onAttachmentClick={onAttachmentClick}
                  isEditing={isEditing}
                  onRemoveItem={handleRemoveItem}
                  isLast={isLast}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
)

ChatBubble.displayName = 'ChatBubble'

export default ChatBubble
