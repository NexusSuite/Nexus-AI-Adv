import { createPortal } from 'react-dom'
import { Icons } from '@nexus/icons'
import { Button } from '../../../../index'
import { ActiveChip } from '../types'
import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { cn } from '@nexus/lib'
import { chipStore } from '@nexus/engine'

interface ChipPreviewCardProps {
  activeChip: ActiveChip
  onClose: () => void
  onUpdateTitle?: (newTitle: string) => void
  onUpdateContent?: (newUpdateContent: string) => void
  editable?: boolean
}

export function ChipPreviewCard({ activeChip, onClose, onUpdateTitle, onUpdateContent, editable = false }: ChipPreviewCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: -1000, y: -1000 })
  const [isDragging, setIsDragging] = useState(false)
  const [isManuallyMoved, setIsManuallyMoved] = useState(false)
  const [isHoveringCard, setIsHoveringCard] = useState(false)
  const dragStartRef = useRef({ x: 0, y: 0, startX: 0, startY: 0 })
  const [localTitle, setLocalTitle] = useState(activeChip.label)
  const [localContent, setLocalContent] = useState(activeChip.content)

  const isPopup = editable // If editable, it's a popup. If not, it's a hover card.

  useEffect(() => {
    setLocalTitle(activeChip.label)
    setLocalContent(activeChip.content)
  }, [activeChip.label, activeChip.content])

  const updatePosition = (targetRect: DOMRect) => {
    if (!cardRef.current) return

    const card = cardRef.current.getBoundingClientRect()
    const viewport = { w: window.innerWidth, h: window.innerHeight }
    const padding = 12
    const gap = 8

    let x = targetRect.left + targetRect.width / 2 - card.width / 2
    x = Math.max(padding, Math.min(x, viewport.w - card.width - padding))

    let y = targetRect.top - gap - card.height
    if (y < padding) {
      y = targetRect.bottom + gap
    }

    y = Math.max(padding, Math.min(y, viewport.h - card.height - padding))

    setPosition({ x, y })
  }

  useEffect(() => {
    if (isManuallyMoved || isDragging) return

    let rafId: number
    const track = () => {
      const chipEl = document.querySelector(`[data-chip-ref="${activeChip.refId}"]`)
      if (chipEl) {
        updatePosition(chipEl.getBoundingClientRect())
      }
      rafId = requestAnimationFrame(track)
    }

    track()
    return () => cancelAnimationFrame(rafId)
  }, [activeChip.refId, isManuallyMoved, isDragging])

  useLayoutEffect(() => {
    if (!isManuallyMoved) {
      updatePosition(activeChip.rect)
    }
  }, [activeChip])

  useEffect(() => {
    const handleClose = () => {
      if (isPopup || !isHoveringCard) {
        onClose()
      }
    }
    window.addEventListener('close-chip-card', handleClose)
    return () => window.removeEventListener('close-chip-card', handleClose)
  }, [onClose, isPopup, isHoveringCard])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setIsManuallyMoved(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startX: position.x,
      startY: position.y,
    }
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !cardRef.current) return

      const card = cardRef.current.getBoundingClientRect()
      const padding = 12
      const viewport = { w: window.innerWidth, h: window.innerHeight }

      const dx = e.clientX - dragStartRef.current.x
      const dy = e.clientY - dragStartRef.current.y

      let newX = dragStartRef.current.startX + dx
      let newY = dragStartRef.current.startY + dy

      newX = Math.max(padding, Math.min(newX, viewport.w - card.width - padding))
      newY = Math.max(padding, Math.min(newY, viewport.h - card.height - padding))

      setPosition({ x: newX, y: newY })
    }

    const handleMouseUp = () => setIsDragging(false)

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging])

  const renderContent = () => {
    switch (activeChip.type) {
      case 'image':
        return (
          <div className="flex flex-col bg-white">
            <div className="relative group/img max-h-[450px] overflow-hidden">
              <img src={localContent} className="w-full h-auto object-contain block" alt={localTitle} />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <Button variant="secondary" size="sm" onClick={() => window.open(localContent, '_blank')}>
                  View Full Image
                </Button>
              </div>
            </div>
            {editable && (
              <div className="p-3 border-t border-border bg-slate-50/50 dark:bg-zinc-900/50">
                <div className="flex items-center gap-2 px-2 py-1.5 bg-white dark:bg-zinc-800 rounded-lg border border-border/50">
                  <Icons.Link size={12} className="text-muted-foreground shrink-0" />
                  <input
                    className="w-full bg-transparent border-0 p-0 text-[10px] text-muted-foreground font-mono focus:ring-0"
                    placeholder="Image URL..."
                    value={localContent}
                    onChange={(e) => {
                      const newContent = e.target.value
                      setLocalContent(newContent)
                      onUpdateContent?.(newContent)
                      window.dispatchEvent(new CustomEvent('update-chip-content', {
                        detail: { refId: activeChip.refId, content: newContent, activeChip }
                      }))
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        )

      case 'link':
        return (
          <div className="flex flex-col gap-0 bg-white">
            <div className="border-b border-border/40 p-6 flex flex-col gap-4 items-center text-center">
              <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                <Icons.ExternalLink size={20} />
              </div>
              <div className="space-y-1 w-full">
                {editable ? (
                  <input
                    className="w-full bg-transparent border-0 p-0 text-center font-semibold text-sm text-foreground focus:ring-0 italic"
                    value={localTitle}
                    onChange={(e) => {
                      const newTitle = e.target.value
                      setLocalTitle(newTitle)
                      onUpdateTitle?.(newTitle)
                      window.dispatchEvent(new CustomEvent('update-chip-title', {
                        detail: { refId: activeChip.refId, title: newTitle, activeChip }
                      }))
                    }}
                  />
                ) : (
                  <h4 className="font-semibold text-sm text-foreground leading-tight italic">{localTitle}</h4>
                )}
                {editable ? (
                  <input
                    className="w-full bg-transparent border-0 p-0 text-center text-[10px] text-muted-foreground font-mono focus:ring-0"
                    value={localContent}
                    onChange={(e) => {
                      const newContent = e.target.value
                      setLocalContent(newContent)
                      onUpdateContent?.(newContent)
                      window.dispatchEvent(new CustomEvent('update-chip-content', {
                        detail: { refId: activeChip.refId, content: newContent, activeChip }
                      }))
                    }}
                  />
                ) : (
                  <p className="text-[10px] text-muted-foreground font-mono break-all line-clamp-1">
                    {localContent}
                  </p>
                )}
              </div>
            </div>
            <button
              className="w-full py-3 text-[11px] font-bold text-primary hover:bg-primary/5 transition-colors uppercase tracking-widest border-t border-border/10"
              onClick={() => window.open(localContent, '_blank')}
            >
              Follow Link
            </button>
          </div>
        )

      case 'code':
      default:
        return (
          <div className="bg-white">
            <textarea
              readOnly={!editable}
              className={cn(
                'w-full bg-transparent border-0 p-5 text-[12px] leading-[1.8] font-mono focus:ring-0 resize-none custom-scrollbar',
                'max-h-[400px]'
              )}
              style={{ height: (localContent?.length || 0) < 150 ? '120px' : '300px' }}
              value={localContent}
              onChange={(e) => {
                if (editable) {
                  const newContent = e.target.value
                  setLocalContent(newContent)
                  onUpdateContent?.(newContent)
                  window.dispatchEvent(new CustomEvent('update-chip-content', {
                    detail: { refId: activeChip.refId, content: newContent, activeChip }
                  }))
                }
              }}
            />
          </div>
        )
    }
  }

  return createPortal(
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHoveringCard(true)}
      onMouseLeave={() => {
        setIsHoveringCard(false)
        if (!isPopup) onClose()
      }}
      className={cn(
        'fixed z-[9999] animate-in zoom-in-95 fade-in duration-200 pointer-events-auto',
        isDragging ? 'cursor-move transition-none' : 'transition-all duration-300'
      )}
      style={{
        left: position.x,
        top: position.y,
        visibility: position.x === -1000 ? 'hidden' : 'visible',
      }}
    >
      <div className={cn(
        "bg-card/80 backdrop-blur-xl border border-border/50 shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-2xl overflow-hidden ring-1 ring-white/10 transition-all",
        isPopup ? "w-[400px]" : "w-[300px]"
      )}>
        <div
          onMouseDown={handleMouseDown}
          className="px-4 py-1.5 flex items-center justify-between border-b border-border bg-slate-50/50 dark:bg-zinc-900/50 cursor-move select-none"
        >
          <div className="flex items-center gap-2 max-w-[80%]">
            <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
              {activeChip.type === 'image' ? <Icons.Image size={14} /> : <Icons.FileText size={14} />}
            </div>
                {editable && activeChip.type !== 'link' ? (
                  <input
                    className="bg-transparent border-0 p-0 text-[11px] font-bold text-foreground/90 focus:ring-0 w-full"
                    value={localTitle}
                    onChange={(e) => {
                      const newTitle = e.target.value
                      setLocalTitle(newTitle)
                      onUpdateTitle?.(newTitle)
                      window.dispatchEvent(new CustomEvent('update-chip-title', {
                        detail: { refId: activeChip.refId, title: newTitle, activeChip }
                      }))
                    }}
                  />
                ) : (
                  <h3 className="text-[11px] font-bold text-foreground/90 truncate tracking-wide">{localTitle}</h3>
                )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-lg hover:bg-destructive/10 hover:text-destructive transition-all"
            onClick={onClose}
          >
            <Icons.X size={15} />
          </Button>
        </div>

        <div className="bg-white/50 backdrop-blur-md">{renderContent()}</div>
      </div>
    </div>,
    document.body
  )
}
