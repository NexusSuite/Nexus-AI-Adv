import { useState, useCallback, useRef, useEffect, useMemo } from 'react'
import { Message, Attachment, Block, ContextItem } from '@nexus/types'

export interface PreviewState {
  isOpen: boolean
  images: Attachment[]
  currentIndex: number
}

export interface SelectionMenuState {
  isVisible: boolean
  pos: { x: number; y: number }
}

export function useChatMain({
  messages,
  onAddContext,
  onClearAllContext,
  onExpandItem,
  onModeChange,
  onFocusChange,
  containerId,
  displayLimit}: {
  messages: Message[]
  onAddContext?: (item: Omit<ContextItem, 'id' | 'timestamp'>) => void
  onClearAllContext?: () => void
  onExpandItem?: (item: any) => void
  onModeChange?: (mode: 'normal' | 'ask') => void
  onFocusChange?: (isFocus: boolean) => void
  containerId: string
  displayLimit: number
  setDisplayLimit: (limit: number | ((prev: number) => number)) => void
  WINDOW_SIZE: number
}) {
  const virtuosoRef = useRef<any>(null)
  const [activeChip, setActiveChip] = useState<any>(null)
  const [previewState, setPreviewState] = useState<PreviewState>({
    isOpen: false,
    images: [],
    currentIndex: 0,
  })
  const [executionStatus, setExecutionStatus] = useState<'idle' | 'running' | 'paused'>('idle')
  const [isInputFocus, setIsLocalInputFocus] = useState(false)
  const [isHistoryLoading, setIsHistoryLoading] = useState(false)
  const [showScrollButton, setShowScrollButton] = useState(false)
  const [viewport, setViewport] = useState<HTMLElement | null>(null)
  const [selectionMenu, setSelectionMenu] = useState<SelectionMenuState>({
    isVisible: false,
    pos: { x: 0, y: 0 },
  })
  const [highlightedId, setHighlightedId] = useState<string | null>(null)

  const virtualData = useMemo(() => {
    const items: Array<{ type: 'message'; data: Message } | { type: 'date'; data: Date }> = []
    let lastDate: string | null = null
    const recentMessages = messages.slice(-displayLimit)

    recentMessages.forEach((msg) => {
      const msgDate = new Date(msg.timestamp || new Date()).toDateString()
      if (msgDate !== lastDate) {
        items.push({ type: 'date', data: new Date(msg.timestamp || new Date()) })
        lastDate = msgDate
      }
      items.push({ type: 'message', data: msg })
    })

    return items
  }, [messages, displayLimit])

  useEffect(() => {
    const handleShow = (e: any) => {
      setActiveChip({
        ...e.detail,
        // Ensure callbacks are preserved if they exist in the event
        onUpdateTitle: e.detail.onUpdateTitle,
        onUpdateContent: e.detail.onUpdateContent,
      })
    }
    const handleClose = () => setActiveChip(null)
    window.addEventListener('show-chip-card', handleShow)
    window.addEventListener('close-chip-card', handleClose)
    return () => {
      window.removeEventListener('show-chip-card', handleShow)
      window.removeEventListener('close-chip-card', handleClose)
    }
  }, [])

  const scrollToId = useCallback(
    (id: string) => {
      const index = virtualData.findIndex((item) => item.type === 'message' && item.data.id === id)
      if (index !== -1) {
        virtuosoRef.current?.scrollToIndex({
          index,
          align: 'center',
          behavior: 'smooth',
        })

        // Temporary highlight
        setHighlightedId(id)
        setTimeout(() => setHighlightedId(null), 1200)

        return true
      }
      return false
    },
    [virtualData]
  )

  const handleAskTrigger = useCallback(
    (text: string) => {
      onAddContext?.({
        type: 'ask',
        text: text.length > 50 ? text.substring(0, 50) + '...' : text,
        data: (() => {
          const selection = window.getSelection()
          if (!selection || !selection.toString().trim()) return undefined

          const anchorEl =
            (selection.anchorNode as any)?.nodeType === 3
              ? (selection.anchorNode as any).parentElement
              : (selection.anchorNode as any)

          const bubbleEl = (anchorEl as HTMLElement | null)?.closest?.('[id^="message-"]') as HTMLElement | null
          const messageId = bubbleEl?.id?.replace('message-', '')
          if (!messageId) return undefined

          const selectedText = selection.toString()
          const msg = messages.find((m) => m.id === messageId)
          if (!msg) return undefined

          const startIndex = msg.content.indexOf(selectedText)
          if (startIndex < 0) return { sourceMessageId: messageId, selectedText }

          return {
            sourceMessageId: messageId,
            selectedText,
            startIndex,
            endIndex: startIndex + selectedText.length,
          }
        })(),
      })
      onModeChange?.('ask')
    },
    [messages, onAddContext, onModeChange]
  )

  const handleReply = useCallback(
    (msgId: string) => {
      const msg = messages.find((m) => m.id === msgId)
      if (msg) {
        onAddContext?.({
          type: 'reply',
          text: msg.content.length > 60 ? msg.content.substring(0, 60) + '...' : msg.content,
          data: { sourceMessageId: msgId },
        })
      }
    },
    [messages, onAddContext]
  )

  const handleContextAction = useCallback(
    (action: 'pause' | 'stop' | 'play') => {
      if (action === 'pause') setExecutionStatus('paused')
      else if (action === 'play') setExecutionStatus('running')
      else onClearAllContext?.()
    },
    [onClearAllContext]
  )

  const handleAttachmentClick = useCallback(
    (attachment: Attachment | Block, allImages?: (Attachment | Block)[]) => {
      const isBlock = 'displayMode' in attachment
      const type = attachment.type
      const preview = isBlock ? (attachment as Block).data?.preview || (attachment as Block).data?.url : (attachment as Attachment).preview

      if (type === 'image' && preview) {
        const images = allImages || [attachment]
        const index = images.findIndex((img) => img.id === attachment.id)

        const galleryImages = images.map((img) => {
          const isImgBlock = 'displayMode' in img
          const imgBlock = img as Block
          const imgAttachment = img as Attachment
          
          return {
            id: img.id,
            type: 'image' as const,
            name: isImgBlock ? imgBlock.data?.name || 'Image' : imgAttachment.name,
            preview: isImgBlock ? imgBlock.data?.preview || imgBlock.data?.url : imgAttachment.preview,
          }
        })

        setPreviewState({
          isOpen: true,
          images: galleryImages as Attachment[],
          currentIndex: index >= 0 ? index : 0,
        })
      } else if (type === 'reply' || type === 'ask' || type === 'labs') {
        const msgId = isBlock ? (attachment as Block).id : (attachment as Attachment).id
        const targetId = isBlock
          ? ((attachment as Block).data as any)?.messageId || msgId
          : ((attachment as Attachment).payload as any)?.sourceMessageId ||
            ((attachment as Attachment).payload as any)?.messageId ||
            msgId
        
        if (targetId) scrollToId(targetId)
      } else {
        onExpandItem?.(attachment)
      }
    },
    [onExpandItem, scrollToId]
  )

  const handleLocalFocusChange = useCallback(
    (focus: boolean) => {
      setIsLocalInputFocus(focus)
      onFocusChange?.(focus)
    },
    [onFocusChange]
  )

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewState((prev) => ({ ...prev, isOpen: false }))
    }

    const handleMouseUp = (e: MouseEvent) => {
      const selection = window.getSelection()
      if (selection && selection.toString().trim()) {
        const target = e.target as HTMLElement
        if (target.closest('[data-pro-editor="true"]')) {
          setSelectionMenu((prev) => (prev.isVisible ? { ...prev, isVisible: false } : prev))
          return
        }

        const range = selection.getRangeAt(0)
        const rect = range.getBoundingClientRect()
        const container = document.getElementById(containerId)
        const messageBubble = target.closest('[id^="message-"]')
        
        if (container?.contains(selection.anchorNode)) {
          if (messageBubble) {
            const isUserBubble = messageBubble.classList.contains('items-end')
            
            if (isUserBubble) {
              setSelectionMenu((prev) => (prev.isVisible ? { ...prev, isVisible: false } : prev))
              return
            }
          }

          setSelectionMenu({
            isVisible: true,
            pos: { x: rect.left + rect.width / 2, y: rect.top },
          })
        }
      } else {
        setSelectionMenu((prev) => (prev.isVisible ? { ...prev, isVisible: false } : prev))
      }
    }

    const hideMenu = () => setSelectionMenu((prev) => (prev.isVisible ? { ...prev, isVisible: false } : prev))

    window.addEventListener('keydown', handleEsc)
    window.addEventListener('mouseup', handleMouseUp as any)
    window.addEventListener('scroll', hideMenu, true)
    const handleDown = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('[id="selection-menu"]')) hideMenu()
    }
    window.addEventListener('mousedown', handleDown)

    return () => {
      window.removeEventListener('keydown', handleEsc)
      window.removeEventListener('mouseup', handleMouseUp as any)
      window.removeEventListener('scroll', hideMenu, true)
      window.removeEventListener('mousedown', handleDown)
    }
  }, [])

  return {
    virtuosoRef,
    activeChip,
    setActiveChip,
    previewState,
    setPreviewState,
    executionStatus,
    isInputFocus,
    isHistoryLoading,
    setIsHistoryLoading,
    showScrollButton,
    setShowScrollButton,
    viewport,
    setViewport,
    selectionMenu,
    setSelectionMenu,
    virtualData,
    scrollToId,
    handleAskTrigger,
    handleReply,
    handleContextAction,
    handleAttachmentClick,
    handleLocalFocusChange,
    highlightedId
  }
}
