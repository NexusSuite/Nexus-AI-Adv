import { memo } from 'react'
import { cn } from '@nexus/lib'
import type { Block } from '@nexus/engine'
import { BlockRenderer } from '../../renderer/BlockRenderer'

interface MessageContentProps {
  content: string
  blocks?: Block[]
  hasBlocks: boolean
  isUser: boolean
  isLong: boolean
  isExpanded: boolean
  setIsExpanded: (expanded: boolean) => void
  onAttachmentClick?: (attachment: any, allImages?: any[]) => void
  onHighlightClick?: (targetMessageId: string) => void
  highlights?: {
    text: string
    startIndex: number
    endIndex: number
    targetMessageId?: string
  }[]
  writingMode?: 'streaming' | 'chunked' | 'full'
  TRUNCATE_LENGTH: number
}

export const MessageContent = memo(({
  content,
  blocks = [],
  hasBlocks,
  isUser,
  isLong,
  isExpanded,
  setIsExpanded,
  onAttachmentClick,
  onHighlightClick,
  highlights = [],
  writingMode}: MessageContentProps) => {
  const renderContentWithHighlights = (text: string) => {
    if (!highlights || highlights.length === 0) return text;

    // Sort highlights by start index to handle them in order
    const sortedHighlights = [...highlights].sort((a, b) => a.startIndex - b.startIndex);
    
    const result = [];
    let lastIndex = 0;

    sortedHighlights.forEach((highlight, index) => {
      // Add text before highlight
      if (highlight.startIndex > lastIndex) {
        result.push(text.substring(lastIndex, highlight.startIndex));
      }

      // Add highlight
      result.push(
        <span
          key={`highlight-${index}`}
          onClick={(e) => {
            if (highlight.targetMessageId) {
              e.stopPropagation();
              onHighlightClick?.(highlight.targetMessageId);
            }
          }}
          className={cn(
            "bg-primary/20 border-b-2 border-primary/40 transition-colors rounded-sm px-0.5",
            highlight.targetMessageId ? "cursor-pointer hover:bg-primary/30" : "cursor-default"
          )}
          title={highlight.targetMessageId ? "Click to view context" : undefined}
        >
          {text.substring(highlight.startIndex, highlight.endIndex)}
        </span>
      );
      
      lastIndex = highlight.endIndex;
    });

    // Add remaining text
    if (lastIndex < text.length) {
      result.push(text.substring(lastIndex));
    }

    return result;
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div dir="auto" className="whitespace-pre-wrap break-words [overflow-wrap:anywhere] select-text relative">
        {hasBlocks ? (
          <div className="inline">
            {blocks.map((block) => (
              <BlockRenderer
                key={block.id}
                block={block}
                isUser={isUser}
                onAttachmentClick={onAttachmentClick}
                allBlocks={blocks}
              />
            ))}
          </div>
        ) : (
          <>
            {renderContentWithHighlights(content)}
            {writingMode !== 'full' && !isUser && (
              <span className="inline-flex ml-1 items-center gap-0.5 opacity-50">
                <span className="w-1 h-3 bg-primary animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">
                  {writingMode === 'streaming' ? 'Streaming' : 'Chunking'}
                </span>
              </span>
            )}
            {isLong && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={cn(
                  'ml-1 font-bold hover:underline inline-flex items-center',
                  isUser ? 'text-primary/80' : 'text-primary'
                )}
              >
                {isExpanded ? '... see less' : '... see more'}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
})

MessageContent.displayName = 'MessageContent'
