import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Message } from '@nexus/types'
import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'

interface ChatTimelineProps {
  messages: Message[]
  viewportRef: React.RefObject<HTMLDivElement | null>
  onScrollTo: (id: string) => void
}

export function ChatTimeline({ messages, viewportRef, onScrollTo }: ChatTimelineProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isPinned, setIsPinned] = useState(false)
  const [hoveredMsg, setHoveredMsg] = useState<Message | null>(null)
  const [pinnedMsg, setPinnedMsg] = useState<Message | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [previewTop, setPreviewTop] = useState<number>(0)

  // Combined state logic
  const isExpanded = isHovering || isPinned
  const activeMsg = hoveredMsg || (isPinned ? pinnedMsg : null)

  // Natural scroll-based active index (for the light highlight when not searching)
  const timelineData = useMemo(() => {
    const sections: { type: 'message'; msg: Message; isLong?: boolean }[] = []
    messages.forEach((msg, idx) => {
      if (msg.role !== 'user') return
      const isSectionBreak = idx > 0 && idx % 15 === 0
      sections.push({
        type: 'message',
        msg,
        isLong: isSectionBreak,
      })
    })
    return sections
  }, [messages])

  const scrollActiveIndex = Math.min(Math.floor(scrollProgress * timelineData.length), timelineData.length - 1)

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    let rafId: number
    const handleScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const { scrollTop, scrollHeight, clientHeight } = viewport
        const progress = scrollTop / (scrollHeight - clientHeight)
        setScrollProgress(isNaN(progress) ? 0 : progress)
      })
    }

    viewport.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      viewport.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(rafId)
    }
  }, [viewportRef, messages])

  const updatePreviewPosition = (target: HTMLElement) => {
    const containerRect = rootRef.current?.getBoundingClientRect()
    if (containerRect) {
      const rect = target.getBoundingClientRect()
      setPreviewTop(rect.top - containerRect.top + rect.height / 2)
    }
  }

  const handleTickHover = (e: React.MouseEvent, msg: Message) => {
    updatePreviewPosition(e.currentTarget as HTMLElement)
    setHoveredMsg(msg)
  }

  const handleTickClick = (e: React.MouseEvent, msg: Message) => {
    setIsPinned(true)
    setPinnedMsg(msg)
    updatePreviewPosition(e.currentTarget as HTMLElement)
  }

  return (
    <div
      ref={rootRef}
      className={cn(
        'absolute left-0 top-1/2 -translate-y-1/2 z-40 flex transition-all duration-500 ease-in-out h-[65%]',
        isExpanded ? 'w-[400px]' : 'w-6'
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false)
        setHoveredMsg(null)
      }}
    >
      {/* Visual Timeline Strip */}
      <div className={cn('flex flex-col items-center py-10 transition-all duration-500', isExpanded ? 'w-16' : 'w-6')}>
        <div className="w-full h-8 flex items-center justify-center text-muted-foreground transition-colors mb-2">
          {isPinned && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsPinned(false)
                setPinnedMsg(null)
                setHoveredMsg(null)
              }}
              className="p-1 hover:bg-muted rounded-md transition-all animate-in fade-in slide-in-from-right-2 text-primary"
            >
              <Icons.ChevronLeft size={18} />
            </button>
          )}
        </div>

        <div className="flex-1 w-full flex flex-col items-center relative overflow-hidden group/timeline">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-border/20" />
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] overflow-hidden">
            <motion.div
              className="w-full bg-primary/50 shadow-[0_0_10px_rgba(var(--primary),0.3)]"
              style={{ height: `${scrollProgress * 100}%` }}
            />
          </div>

          <div
            className="flex-1 w-full flex flex-col overflow-y-auto scrollbar-none py-6 space-y-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {timelineData.map((item, idx) => {
              const isScrollActive = !isExpanded && idx === scrollActiveIndex
              const isInteractionActive = activeMsg?.id === item.msg.id

              return (
                <div key={idx} className="w-full flex flex-col items-center gap-1 group/item relative">
                  <div
                    className="w-full h-4 flex items-center justify-center cursor-pointer group/hitarea relative z-10"
                    onMouseEnter={(e) => handleTickHover(e, item.msg)}
                    onClick={(e) => handleTickClick(e, item.msg)}
                  >
                    <motion.div
                      className={cn(
                        'transition-all duration-500 ease-out',
                        item.isLong
                          ? 'w-2 h-2 bg-muted-foreground/30 rounded-sm'
                          : 'w-1 h-1 bg-muted-foreground/15 rounded-full',
                        // Normal mode (collapsed): subtle highlight based on scroll
                        isScrollActive && 'bg-primary/60 scale-125 w-4 h-[1px]',
                        // Interacted mode (expanded): thick primary highlight
                        isExpanded && (item.isLong ? 'w-7 h-[2px]' : 'w-4 h-[1px]'),
                        isInteractionActive && 'bg-primary w-10 h-[2.5px] shadow-[0_0_12px_rgba(var(--primary),0.5)]'
                      )}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Floating Preview Card */}
      <AnimatePresence>
        {isExpanded && activeMsg && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0, y: '-50%' }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{ top: previewTop }}
            className="absolute left-16 w-72 z-50 pointer-events-auto"
          >
            <div className="bg-background/95 backdrop-blur-xl border border-border/40 rounded-[1.5rem] p-5 shadow-2xl shadow-black/10 ring-1 ring-white/5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-bold uppercase tracking-[0.2em]">
                  <div className="w-2 h-2 rounded-full bg-primary/40 animate-pulse" />
                  <span>
                    {activeMsg.timestamp
                      ? new Date(activeMsg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      : 'Live'}
                  </span>
                </div>

                <button
                  onClick={() => onScrollTo(activeMsg.id)}
                  className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all active:scale-95 cursor-pointer shadow-sm"
                  title="Jump to message"
                >
                  <Icons.ArrowUpRight size={14} strokeWidth={3} />
                </button>
              </div>

              <div className="text-[12px] text-foreground/80 leading-[1.8] line-clamp-3 font-medium tracking-tight select-text">
                {activeMsg.content}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
