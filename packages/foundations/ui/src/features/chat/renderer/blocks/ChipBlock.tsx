import { useRef, useState, useLayoutEffect } from 'react'
import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { createPortal } from 'react-dom'
import type { Block } from '@nexus/engine'

interface ChipBlockProps {
  type: string
  data: any
  isUser?: boolean
  id: string
  onAttachmentClick?: (item: any, allImages?: any[]) => void
  allBlocks?: Block[]
  block?: Block
}

export function ChipBlock({ type, data, isUser, id, onAttachmentClick, allBlocks, block }: ChipBlockProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 })
  const chipRef = useRef<HTMLButtonElement>(null)
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null)
  const enterTimeout = useRef<NodeJS.Timeout | null>(null)

  const handleMouseEnter = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
    if (enterTimeout.current) clearTimeout(enterTimeout.current)
    enterTimeout.current = setTimeout(() => {
      setIsHovered(true)
    }, 400)
  }

  const handleMouseLeave = () => {
    if (enterTimeout.current) clearTimeout(enterTimeout.current)
    hoverTimeout.current = setTimeout(() => {
      setIsHovered(false)
    }, 150)
  }

  useLayoutEffect(() => {
    if (!isHovered) return

    let animationFrame: number
    const updatePosition = () => {
      const rect = chipRef.current?.getBoundingClientRect()
      if (rect) {
        setPreviewPos({
          x: rect.left + rect.width / 2,
          y: rect.top,
        })
      }
      animationFrame = requestAnimationFrame(updatePosition)
    }

    updatePosition()
    return () => cancelAnimationFrame(animationFrame)
  }, [isHovered])

  const getIcon = () => {
    switch (type) {
      case 'image':
        return <Icons.Image size={11} strokeWidth={2.5} />
      case 'link':
        return <Icons.ExternalLink size={11} strokeWidth={2.5} />
      case 'reply':
        return <Icons.Reply size={11} strokeWidth={2.5} />
      case 'ask':
      case 'workflow':
        return <Icons.Sparkles size={11} strokeWidth={2.5} />
      default:
        return <Icons.FileText size={11} strokeWidth={2.5} />
    }
  }

  const getColors = () => {
    if (isUser) {
      return 'bg-white/10 text-primary-foreground border-primary/20 hover:bg-white/20 hover:border-white/40'
    }
    switch (type) {
      case 'image':
        return 'bg-blue-500/5 text-blue-600 border-blue-500/10 hover:bg-blue-500/10 hover:border-blue-500/30'
      case 'link':
        return 'bg-purple-500/5 text-purple-600 border-purple-500/10 hover:bg-purple-500/10 hover:border-purple-500/30'
      case 'pasted':
        return 'bg-slate-500/5 text-slate-600 border-slate-500/10 hover:bg-slate-500/10 hover:border-slate-500/30'
      default:
        return 'bg-primary/5 text-primary border-primary/10 hover:bg-primary/10 hover:border-primary/30'
    }
  }

  const [copied, setCopied] = useState(false)

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const content = data?.url || data?.text || data?.preview || data?.contentPreview || ''
    if (!content) return

    try {
      if (typeof window !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(content)
      } else {
        throw new Error('Clipboard API not available')
      }
    } catch (err) {
      console.error('Clipboard writeText failed', err)
      try {
        const textArea = document.createElement('textarea')
        textArea.value = content
        textArea.style.position = 'fixed'
        textArea.style.left = '-9999px'
        textArea.style.top = '0'
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        document.execCommand('copy')
        textArea.remove()
      } catch (fallbackErr) {
        console.error('Final fallback copy failed', fallbackErr)
        return
      }
    }

    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (type === 'link' && data?.url) {
      window.open(data.url, '_blank')
    } else if ((type === 'image' || type === 'file' || type === 'pasted' || type === 'reply') && onAttachmentClick) {
      const allImages = allBlocks?.filter((b) => b.type === 'image')
      onAttachmentClick(block || { id, type, data }, allImages)
    } else if (data?.url) {
      window.open(data.url, '_blank')
    }
  }

  return (
    <span
      className="inline-block relative align-middle select-none pointer-events-auto"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        ref={chipRef}
        onClick={handleClick}
        className={cn(
          'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold mx-1 transition-all cursor-pointer align-middle select-none active:opacity-70',
          getColors()
        )}
      >
        {getIcon()}
        <span className="max-w-[100px] truncate uppercase tracking-tight">
          {data?.name || data?.label || data?.contentPreview || (type === 'link' ? data?.url : 'Attachment')}
        </span>
      </button>

      {isHovered &&
        createPortal(
          <div
            onMouseEnter={() => {
              if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
              setIsHovered(true)
            }}
            onMouseLeave={handleMouseLeave}
            style={{
              position: 'fixed',
              left: previewPos.x,
              top: previewPos.y - 12,
              transform: 'translate(-50%, -100%)',
              zIndex: 9999,
              pointerEvents: 'auto',
            }}
            className="mb-2 w-64 cursor-default"
          >
            <div className="bg-popover text-popover-foreground border border-border shadow-[0_15px_40px_rgba(0,0,0,0.2)] rounded-2xl overflow-hidden p-4">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div
                  className={cn(
                    'w-7 h-7 rounded-lg flex items-center justify-center shrink-0',
                    isUser ? 'bg-primary/10 text-primary' : getColors().split(' ')[0]
                  )}
                >
                  {getIcon()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold truncate text-foreground">{data?.name || data?.label || type}</div>
                  <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest">{type}</div>
                </div>
                <button
                  onClick={handleCopy}
                  className="p-1.5 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors pointer-events-auto"
                >
                  {copied ? <Icons.Check size={13} /> : <Icons.Copy size={13} />}
                </button>
              </div>

              {type === 'image' && data?.preview && (
                <div className="mt-2 rounded-xl overflow-hidden border border-border/10 shadow-sm">
                  <img src={data.preview} alt="" className="w-full h-auto max-h-32 object-cover" />
                </div>
              )}

              {type === 'link' && data?.url && (
                <div className="mt-2 text-[9px] text-muted-foreground break-all line-clamp-2 italic font-mono bg-muted/30 p-2 rounded-xl border border-border/10">
                  {data.url}
                </div>
              )}

              {type === 'pasted' && data?.text && (
                <div className="mt-2 text-[10px] text-muted-foreground font-mono bg-muted/40 p-2.5 rounded-xl border border-border/10 leading-relaxed max-h-40 overflow-y-auto custom-scrollbar">
                  {data.text}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </span>
  )
}

