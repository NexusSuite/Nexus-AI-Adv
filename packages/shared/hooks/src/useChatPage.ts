import { useState, useCallback, useMemo } from 'react'
import { Message, ChatSection } from '@nexus/types'
import { MOCK_CHAT_SECTIONS } from '@nexus/data'
import { ContextType } from '@nexus/config'
import { parseContent, chipStore } from '@nexus/engine'

export interface UseChatPageReturn {
  sections: ChatSection[]
  activeSectionId: string
  activeSection: ChatSection | undefined
  allMessages: Message[]
  askMessages: Message[]
  isThinking: boolean
  activeContext: ContextType | null
  contextItems: any[]
  expandedItem: any
  handleSend: (content: string, mode?: 'normal' | 'ask', attachments?: any[]) => void
  handleSectionClick: (id: string) => void
  handleNewSection: () => void
  handleContextSelect: (ctx: ContextType | null) => void
  addContextItem: (item: any) => void
  removeContextItem: (id: string) => void
  clearAllContext: () => void
  handleExpandItem: (item: any) => void
  handleEdit: (id: string, content: string) => void
  handleDelete: (id: string) => void
  setExpandedItem: (item: any) => void
  loadPreviousSection: () => boolean
}

export function useChatPage(): UseChatPageReturn {
  const [sections, setSections] = useState<ChatSection[]>(MOCK_CHAT_SECTIONS)
  const [activeSectionId, setActiveSectionId] = useState<string>(
    MOCK_CHAT_SECTIONS[MOCK_CHAT_SECTIONS.length - 1]?.id
  )
  const [isThinking, setIsThinking] = useState(false)
  const [activeContext, setActiveContext] = useState<ContextType | null>(null)
  const [contextItems, setContextItems] = useState<any[]>([])
  const [expandedItem, setExpandedItem] = useState<any>(null)

  const activeSection = useMemo(
    () => sections.find((s) => s.id === activeSectionId),
    [sections, activeSectionId]
  )

  const allMessages = useMemo(() => activeSection?.messages || [], [activeSection])

  const askMessages = useMemo(() => activeSection?.askMessages || [], [activeSection])

  const generateAssistantResponse = useCallback((userContent: string, attachments: any[] = [], mode: 'normal' | 'ask' = 'normal') => {
    setIsThinking(true)
    setTimeout(() => {
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: mode === 'ask' 
          ? `I've analyzed your query regarding "${userContent}". Based on the ${attachments.length} context items provided, here is my analysis...`
          : `I received your message: ${userContent}. ${attachments.length > 0 ? `I've also processed the ${attachments.length} items you referenced.` : ''}`,
        timestamp: new Date(),
        metadata: {
          reliability: { fact: 95, analysis: 90, speculation: 5, search: 10 },
          tokens: 42
        }
      }
      
      setSections(prev => prev.map(s => {
        if (s.id === activeSectionId) {
          if (mode === 'ask') {
            return {
              ...s,
              askMessages: [...(s.askMessages || []), assistantMsg]
            }
          }
          return {
            ...s,
            messages: [...s.messages, assistantMsg]
          }
        }
        return s
      }))
      setIsThinking(false)
    }, 1500)
  }, [activeSectionId])

  const handleEdit = useCallback((id: string, content: string) => {
    let msgToRegenerate: { content: string; attachments: any[]; mode: 'normal' | 'ask' } | null = null

    setSections((prev) =>
      prev.map((s) => {
        if (s.id === activeSectionId) {
          // Check normal messages
          let msgIndex = s.messages.findIndex((m) => m.id === id)
          if (msgIndex !== -1) {
            const message = s.messages[msgIndex]
            if (message.role === 'user') {
              msgToRegenerate = { content, attachments: message.attachments || [], mode: 'normal' }
            }
            const updatedMessages = s.messages.map((m, i) => (i === msgIndex ? { ...m, content } : m))
            return { ...s, messages: updatedMessages.slice(0, msgIndex + 1) }
          }

          // Check ask messages
          msgIndex = (s.askMessages || []).findIndex((m) => m.id === id)
          if (msgIndex !== -1) {
            const message = (s.askMessages || [])[msgIndex]
            if (message.role === 'user') {
              msgToRegenerate = { content, attachments: message.attachments || [], mode: 'ask' }
            }
            const updatedMessages = (s.askMessages || []).map((m, i) => (i === msgIndex ? { ...m, content } : m))
            return { ...s, askMessages: updatedMessages.slice(0, msgIndex + 1) }
          }
        }
        return s
      })
    )

    if (msgToRegenerate) {
      const { content: regContent, attachments: regAttachments, mode: regMode } = msgToRegenerate as any
      generateAssistantResponse(regContent, regAttachments, regMode)
    }
  }, [activeSectionId, generateAssistantResponse])

  const handleDelete = useCallback((id: string) => {
    setSections(prev => prev.map(s => {
      if (s.id === activeSectionId) {
        // Handle normal messages
        const msgIndex = s.messages.findIndex(m => m.id === id)
        if (msgIndex !== -1) {
          const message = s.messages[msgIndex]
          let messagesToKeep = s.messages.filter(m => m.id !== id)
          if (message.role === 'user') {
            const nextMsg = s.messages[msgIndex + 1]
            if (nextMsg && nextMsg.role === 'assistant') {
              messagesToKeep = messagesToKeep.filter(m => m.id !== nextMsg.id)
            }
          }
          return { ...s, messages: messagesToKeep }
        }

        // Handle ask messages
        const askMsgIndex = (s.askMessages || []).findIndex(m => m.id === id)
        if (askMsgIndex !== -1) {
          const message = (s.askMessages || [])[askMsgIndex]
          let messagesToKeep = (s.askMessages || []).filter(m => m.id !== id)
          if (message.role === 'user') {
            const nextMsg = (s.askMessages || [])[askMsgIndex + 1]
            if (nextMsg && nextMsg.role === 'assistant') {
              messagesToKeep = messagesToKeep.filter(m => m.id !== nextMsg.id)
            }
          }

          const nextMessages = s.messages.map((m) => {
            let changed = false
            let next = m

            if (m.highlights?.some((h) => h.targetMessageId === id)) {
              const filtered = (m.highlights || []).filter((h) => h.targetMessageId !== id)
              next = { ...next, highlights: filtered.length ? filtered : undefined }
              changed = true
            }

            if (m.replyTargetMessageId === id) {
              const nextCount = Math.max(0, (m.replyCount || 0) - 1)
              next = {
                ...next,
                replyCount: nextCount > 0 ? nextCount : undefined,
                replyTargetMessageId: nextCount > 0 ? m.replyTargetMessageId : undefined,
              }
              changed = true
            }

            return changed ? next : m
          })

          return { ...s, askMessages: messagesToKeep, messages: nextMessages }
        }
      }
      return s
    }))
  }, [activeSectionId])

  const handleSend = useCallback((content: string, mode: 'normal' | 'ask' = 'normal', externalAttachments?: any[]) => {
    if (!content.trim()) return

    const { blocks } = parseContent(content, (_, id) => chipStore.get(id))

    const contextAttachments = contextItems.map((item) => {
      if (item.type === 'ask' || item.type === 'reply') {
        const sourceMessageId = item?.data?.sourceMessageId as string | undefined
        const sourceMessage = sourceMessageId ? allMessages.find((m) => m.id === sourceMessageId) : undefined
        const previewText =
          sourceMessage?.content
            ? sourceMessage.content.length > 90
              ? sourceMessage.content.substring(0, 90) + '...'
              : sourceMessage.content
            : item.text

        return {
          id: item.id,
          type: item.type as any,
          name: previewText,
          payload: {
            ...item.data,
            messageId: sourceMessageId,
            contentPreview: previewText,
            text: previewText,
          },
        }
      }

      return {
        id: item.id,
        type: item.type as any,
        name: item.text,
        payload: item.data,
      }
    })

    const attachments = [...contextAttachments, ...(externalAttachments || [])]

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
      status: 'sent',
      attachments: attachments.length > 0 ? attachments : undefined,
      blocks: blocks.length > 0 ? blocks : undefined
    }

    // If any context item is 'ask' or 'reply' while in ask mode, route to askMessages
    const hasAskContext = contextItems.some(item => item.type === 'ask' || item.type === 'reply')
    const finalMode = mode === 'ask' || hasAskContext ? 'ask' : 'normal'

    setSections(prev => prev.map(s => {
      if (s.id === activeSectionId) {
        const interactionItem = contextItems.find((item) => item.type === 'ask' || item.type === 'reply')
        const sourceMessageId = interactionItem?.data?.sourceMessageId as string | undefined

        const nextBase =
          finalMode === 'ask'
            ? { ...s, askMessages: [...(s.askMessages || []), userMsg] }
            : { ...s, messages: [...s.messages, userMsg] }

        if (!interactionItem || !sourceMessageId) return nextBase

        const sourceMessage = nextBase.messages.find((m) => m.id === sourceMessageId)
        if (!sourceMessage) return nextBase

        if (interactionItem.type === 'ask') {
          const selectedText = interactionItem?.data?.selectedText as string | undefined
          const startIndex = interactionItem?.data?.startIndex as number | undefined
          const endIndex = interactionItem?.data?.endIndex as number | undefined

          const resolvedStartIndex =
            typeof startIndex === 'number'
              ? startIndex
              : selectedText
                ? sourceMessage.content.indexOf(selectedText)
                : -1

          const resolvedEndIndex =
            typeof endIndex === 'number'
              ? endIndex
              : resolvedStartIndex >= 0 && selectedText
                ? resolvedStartIndex + selectedText.length
                : -1

          if (!selectedText || resolvedStartIndex < 0 || resolvedEndIndex < 0) return nextBase

          const nextHighlight = {
            text: selectedText,
            startIndex: resolvedStartIndex,
            endIndex: resolvedEndIndex,
            targetMessageId: userMsg.id,
          }

          const nextMessages = nextBase.messages.map((m) => {
            if (m.id !== sourceMessageId) return m
            const existing = m.highlights || []
            return { ...m, highlights: [...existing, nextHighlight] }
          })

          return { ...nextBase, messages: nextMessages }
        }

        const nextMessages = nextBase.messages.map((m) => {
          if (m.id !== sourceMessageId) return m
          const current = m.replyCount || 0
          return { ...m, replyCount: current + 1, replyTargetMessageId: userMsg.id }
        })

        return { ...nextBase, messages: nextMessages }
      }
      return s
    }))

    setContextItems([])
    generateAssistantResponse(content, attachments, finalMode)
  }, [activeSectionId, allMessages, contextItems, generateAssistantResponse])

  const handleSectionClick = useCallback((id: string) => {
    setActiveSectionId(id)
  }, [])

  const handleNewSection = useCallback(() => {
    const newId = `section-${Date.now()}`
    const newSection: ChatSection = {
      id: newId,
      index: sections.length,
      createdAt: new Date(),
      summary: 'New Conversation',
      contextType: 'general',
      messages: [],
      tags: []
    }
    setSections(prev => [...prev, newSection])
    setActiveSectionId(newId)
  }, [sections.length])

  const handleContextSelect = useCallback((ctx: ContextType | null) => {
    setActiveContext(ctx)
  }, [])

  const addContextItem = useCallback((item: any) => {
    const timestamp = new Date()
    const contextId = Date.now().toString()

    setContextItems((prev) => {
      const nextItem = { ...item, id: contextId, timestamp }
      if (item?.type === 'ask' || item?.type === 'reply') {
        const hasInteraction = prev.some((p) => p.type === 'ask' || p.type === 'reply')
        if (hasInteraction) return prev
        return [...prev, nextItem]
      }
      return [...prev, nextItem]
    })
  }, [])

  const removeContextItem = useCallback((id: string) => {
    setContextItems(prev => prev.filter(item => item.id !== id))
  }, [])

  const clearAllContext = useCallback(() => {
    setContextItems([])
  }, [])

  const handleExpandItem = useCallback((item: any) => {
    setExpandedItem(item)
  }, [])

  const loadPreviousSection = useCallback(() => {
    return false
  }, [])

  return {
    sections,
    activeSectionId,
    activeSection,
    allMessages,
    askMessages,
    isThinking,
    activeContext,
    contextItems,
    expandedItem,
    handleSend,
    handleSectionClick,
    handleNewSection,
    handleContextSelect,
    addContextItem,
    removeContextItem,
    clearAllContext,
    handleExpandItem,
    handleEdit,
    handleDelete,
    setExpandedItem,
    loadPreviousSection
  }
}
