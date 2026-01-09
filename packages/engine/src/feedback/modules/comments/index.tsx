import { useState, useEffect, useCallback } from 'react'
import { MessageSquare, X } from 'lucide-react'
import { cn } from '@nexus/lib'
import { useFeedbackStore } from './store'
import { useCodeExplorerStore } from '../inspector/store'
import { useCoreStore } from '../../core/store'
import { FeedbackSidebar } from './components/FeedbackSidebar'
import { FloatingCommentInput } from './components/FloatingCommentInput'
import { FeedbackMarker } from './components/FeedbackMarker'
import { getSourceInfo, getElementFingerprint, findElementByFingerprint, getElementMetadata } from './utils'
import { FeedbackEntry } from './types'

export function DesignFeedbackModule() {
  const activeMode = useCoreStore((s) => s.activeMode)
  const setActiveMode = useCoreStore((s) => s.setActiveMode)
  const fStore = useFeedbackStore()
  const cStore = useCodeExplorerStore()
  const isActive = activeMode === 'feedback'
  const isCodeMode = activeMode === 'code'
  const isPicking = isActive ? fStore.isPicking : isCodeMode ? cStore.isPicking : false
  const setPicking = isActive ? fStore.setPicking : cStore.setPicking
  const selectedElement = isActive ? fStore.selectedElement : null
  const setSelected = fStore.setSelected
  const hoveredElement = isActive ? fStore.hoveredElement : isCodeMode ? cStore.hoveredElement : null
  const setHovered = isActive ? fStore.setHovered : cStore.setHovered
  const isPanelOpen = fStore.isPanelOpen
  const setPanelOpen = fStore.setPanelOpen
  const [feedbackEntries, setFeedbackEntries] = useState<FeedbackEntry[]>([])
  const [comment, setComment] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const loadFeedback = useCallback(async () => {
    if (!window.feedbackAPI) return
    const data = await window.feedbackAPI.load()
    setFeedbackEntries(data)
  }, [])

  useEffect(() => {
    loadFeedback()
    if (!window.feedbackAPI) return
    return window.feedbackAPI.onChanged(() => loadFeedback())
  }, [loadFeedback])

  const saveFeedbackList = async (list: FeedbackEntry[]) => {
    setFeedbackEntries(list)
    await window.feedbackAPI.save(list)
  }

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      if (!isPicking || selectedElement) return
      const target = e.target as HTMLElement
      if (target && !target.closest('.dev-feedback-system')) {
        setHovered(target)
      }
    }

    const handleClick = (e: MouseEvent) => {
      if (!isPicking || selectedElement) return
      const target = e.target as HTMLElement
      if (target && !target.closest('.dev-feedback-system')) {
        e.preventDefault()
        e.stopPropagation()

        if (isCodeMode) {
          const source = getSourceInfo(target)
          if (source) window.feedbackAPI.openInCode(source)
          setActiveMode(null)
        } else {
          setSelected(target)
        }
        setHovered(null)
      }
    }

    window.addEventListener('mouseover', handleMouseOver)
    window.addEventListener('click', handleClick, true)
    return () => {
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('click', handleClick, true)
    }
  }, [isPicking, selectedElement, isCodeMode, setSelected, setHovered, setActiveMode])

  const handleSave = () => {
    if (!comment.trim() || !selectedElement) return
    const isComponent = !!selectedElement.getAttribute('data-oid')
    const entry: FeedbackEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      comment,
      selector: selectedElement.tagName.toLowerCase(),
      oid: selectedElement.getAttribute('data-oid') || undefined,
      status: 'open' as const,
      replies: [],
      pathname: window.location.pathname,
      source: getSourceInfo(selectedElement),
      type: isComponent ? 'component' : 'element',
      fingerprint: getElementFingerprint(selectedElement),
    }
    saveFeedbackList([...feedbackEntries, entry])
    setComment('')
    setSelected(null)
    setPicking(false)
    setPanelOpen(true)
  }

  const isAnyInspectActive = isPicking && (isActive || isCodeMode)

  // UI visibility rules:
  // Markers are visible ONLY when the Feedback panel is open OR when active picking in feedback mode.
  const showMarkers = isPanelOpen || (isActive && isPicking)

  // Floating button (toggle) disappears during Picking of ANY mode.
  const showFloatingButton = !isAnyInspectActive

  // Panel visibility: Hidden during picking to clear the screen
  const showPanel = isPanelOpen && isActive && !isPicking

  const togglePanel = () => {
    if (isPanelOpen) {
      setPanelOpen(false)
      if (activeMode === 'feedback') setActiveMode(null)
    } else {
      setActiveMode('feedback')
      setPanelOpen(true)
    }
  }

  return (
    <div className="dev-feedback-system contents">
      {showMarkers && <FeedbackMarker feedback={feedbackEntries} isVisible={true} />}

      {/* Persistent Selection Highlight */}
      {selectedId &&
        (() => {
          const entry = feedbackEntries.find((f) => f.id === selectedId)
          if (!entry) return null
          const el = entry.fingerprint
            ? findElementByFingerprint(entry.fingerprint)
            : ((entry.oid
                ? document.querySelector(`[data-oid="${entry.oid}"]`)
                : document.querySelector(entry.selector.replace(/\//g, '\\/').replace(/:/g, '\\:'))) as HTMLElement)

          if (!el) return null
          const rect = el.getBoundingClientRect()
          return (
            <div
              className="fixed pointer-events-none z-[99997] border-2 border-dashed border-[#1677ff] rounded"
              style={{
                top: rect.top - 3,
                left: rect.left - 3,
                width: rect.width + 6,
                height: rect.height + 6,
              }}
            />
          )
        })()}

      {isAnyInspectActive && hoveredElement && !selectedElement && (
        (() => {
          const meta = getElementMetadata(hoveredElement)
          const colors = {
            component: { border: 'border-purple-500', bg: 'bg-purple-500/10', label: 'bg-purple-600' },
            layout: { border: 'border-blue-500', bg: 'bg-blue-500/5', label: 'bg-blue-600' },
            text: { border: 'border-amber-500', bg: 'bg-amber-500/5', label: 'bg-amber-600' },
            input: { border: 'border-emerald-500', bg: 'bg-emerald-500/5', label: 'bg-emerald-600' },
            button: { border: 'border-rose-500', bg: 'bg-rose-500/5', label: 'bg-rose-600' },
            image: { border: 'border-cyan-500', bg: 'bg-cyan-500/5', label: 'bg-cyan-600' },
            element: { border: 'border-slate-500', bg: 'bg-slate-500/5', label: 'bg-slate-600' },
          }[meta.type]

          const rect = hoveredElement.getBoundingClientRect()
          const labelAtTop = rect.top > 40
          
          return (
            <div
              className={cn(
                'fixed pointer-events-none border-2 z-[99998] rounded-md transition-all duration-75',
                colors.border,
                colors.bg
              )}
              style={{
                top: rect.top,
                left: rect.left,
                width: rect.width,
                height: rect.height,
              }}
            >
              <div
                className={cn(
                  'absolute left-0 text-white text-[9px] font-black px-2 py-1.5 rounded-md uppercase tracking-[0.2em] shadow-xl flex items-center gap-2 whitespace-nowrap',
                  isCodeMode ? 'bg-indigo-600' : colors.label,
                  labelAtTop ? '-top-8' : '-bottom-8'
                )}
              >
                <span className="opacity-70">{isCodeMode ? 'SOURCE' : meta.type}</span>
                <span className="w-1 h-1 rounded-full bg-white/40" />
                <span className="normal-case font-bold text-[10px]">{meta.name}</span>
              </div>
              
              {/* Corner Indicators */}
              <div className={cn('absolute -top-1 -left-1 w-2 h-2 rounded-full shadow-sm', colors.label)} />
              <div className={cn('absolute -top-1 -right-1 w-2 h-2 rounded-full shadow-sm', colors.label)} />
              <div className={cn('absolute -bottom-1 -left-1 w-2 h-2 rounded-full shadow-sm', colors.label)} />
              <div className={cn('absolute -bottom-1 -right-1 w-2 h-2 rounded-full shadow-sm', colors.label)} />
            </div>
          )
        })()
      )}

      {isActive && selectedElement && (
        <div className="pointer-events-auto">
          <FloatingCommentInput
            element={selectedElement}
            value={comment}
            onChange={setComment}
            onSave={handleSave}
            onCancel={() => {
              setSelected(null)
              setPicking(false)
              setPanelOpen(true)
            }}
            isEditing={false}
          />
        </div>
      )}

      {showPanel && (
        <div className="pointer-events-auto">
          <FeedbackSidebar
            isOpen={isPanelOpen}
            onClose={() => {
              setActiveMode(null)
              setPanelOpen(false)
            }}
            feedback={feedbackEntries}
            onDelete={(id) => saveFeedbackList(feedbackEntries.filter((f) => f.id !== id))}
            onToggleResolve={(id) => {
              const updated = feedbackEntries.map((f) =>
                f.id === id ? { ...f, status: (f.status === 'resolved' ? 'open' : 'resolved') as any } : f
              )
              saveFeedbackList(updated)
            }}
            onAddReply={(id, text) => {
              const updated = feedbackEntries.map((f) => {
                if (f.id !== id) return f
                return {
                  ...f,
                  replies: [
                    ...f.replies,
                    {
                      text,
                      timestamp: new Date().toISOString(),
                      role: 'user' as const,
                    },
                  ],
                }
              })
              saveFeedbackList(updated)
            }}
            onDeleteReply={(feedbackId, replyIndex) => {
              const updated = feedbackEntries.map((f) => {
                if (f.id !== feedbackId) return f
                const newReplies = [...f.replies]
                newReplies.splice(replyIndex, 1)
                return { ...f, replies: newReplies }
              })
              saveFeedbackList(updated)
            }}
            onCopyForAI={() => {
              const text = feedbackEntries
                .map(
                  (f) =>
                    `[Feedback ID: ${f.id}]\n` +
                    `Component/Element: ${f.oid || f.selector}\n` +
                    `Comment: ${f.comment}\n` +
                    `Status: ${f.status}\n` +
                    `Path: ${f.pathname}\n` +
                    `Replies: ${f.replies.map((r) => `(${r.role}): ${r.text}`).join(' | ')}\n`
                )
                .join('\n---\n')
              navigator.clipboard.writeText(text)
            }}
            isActive={isActive}
            isPicking={isPicking}
            isCodePicking={isCodeMode}
            onToggleActive={() => {
              setPicking(!isPicking)
            }}
            onToggleCodePicking={() => setActiveMode(isCodeMode ? null : 'code')}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>
      )}

      {showFloatingButton && (
        <button
          onClick={togglePanel}
          className={cn(
            'fixed bottom-8 right-8 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all pointer-events-auto z-[100002] hover:scale-110 active:scale-95',
            isPanelOpen ? 'bg-black text-white' : 'bg-blue-600 text-white'
          )}
        >
          {isPanelOpen ? <X size={24} /> : <MessageSquare size={24} />}
        </button>
      )}
    </div>
  )
}
