import { useRef, useEffect } from 'react'
import { ScrollArea } from '../../index'
import ChatBubble from '../chat/message/ChatBubble'
import ChatInputArea from '../chat/input/ChatInputArea'
import { Message } from '@nexus/types'

interface EditorChatProps {
  messages: Message[]
  isThinking: boolean
  onSend: (content: string, attachments?: any[]) => void
}

export function EditorChat({ messages, isThinking, onSend }: EditorChatProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      const scrollElement = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight
      }
    }
  }, [messages, isThinking])

  return (
    <div className="flex flex-col h-full min-h-0 bg-background">
      <div className="flex-1 flex flex-col h-full min-h-0">
        <div className="flex-1 min-h-0">
          <ScrollArea className="h-full px-3 py-4" ref={scrollRef}>
            <div className="space-y-4 pb-2">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground text-xs py-10 opacity-50">
                  Start a conversation to see AI responses...
                </div>
              )}
              {messages.map((msg) => (
                <ChatBubble key={msg.id} id={msg.id} role={msg.role} content={msg.content} />
              ))}
              {isThinking && <ChatBubble id="thinking" role="assistant" content="" isThinking />}
            </div>
          </ScrollArea>
        </div>

        <div className="p-3 border-t border-border mt-auto">
          <ChatInputArea onSend={onSend} isThinking={isThinking} />
        </div>
      </div>
    </div>
  )
}
