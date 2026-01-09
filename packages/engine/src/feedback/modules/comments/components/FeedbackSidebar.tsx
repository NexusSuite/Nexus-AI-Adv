import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, Trash2, Code, CheckCircle2, Clipboard, MousePointer, X } from 'lucide-react'
import { cn } from '@nexus/lib'
import { FeedbackEntry } from '../types'
import { findElementByFingerprint } from '../utils'

interface FeedbackSidebarProps {
  isOpen: boolean
  onClose: () => void
  feedback: FeedbackEntry[]
  onDelete: (id: string) => void
  onToggleResolve: (id: string) => void
  onAddReply: (id: string, text: string) => void
  onDeleteReply: (feedbackId: string, replyIndex: number) => void
  onCopyForAI: () => void
  isActive: boolean
  isCodePicking: boolean
  onToggleActive: () => void
  onToggleCodePicking: () => void
  selectedId: string | null
  onSelect: (id: string | null) => void
}

export function FeedbackSidebar({
  isOpen,
  onClose,
  feedback,
  onDelete,
  onToggleResolve,
  onAddReply,
  onDeleteReply,
  onCopyForAI,
  selectedId,
  onSelect,
  onToggleActive,
  isPicking,
}: FeedbackSidebarProps & { isPicking: boolean }) {
  const [replyingTo, setReplyingTo] = React.useState<string | null>(null)
  const [replyText, setReplyText] = React.useState('')

  const handleAddReply = (id: string) => {
    if (!replyText.trim()) return
    onAddReply(id, replyText)
    setReplyText('')
    setReplyingTo(null)
  }

  const scrollToElement = (f: FeedbackEntry) => {
    try {
      const el = f.fingerprint
        ? findElementByFingerprint(f.fingerprint)
        : ((f.oid
            ? document.querySelector(`[data-oid="${f.oid}"]`)
            : document.querySelector(f.selector.replace(/\//g, '\\/').replace(/:/g, '\\:'))) as HTMLElement)

      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    } catch (e) {
      console.warn('[Nexus] Scroll selector error:', e)
    }
  }

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          initial={{ x: 320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 320, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed top-14 right-4 bottom-24 w-80 bg-white border border-[#d9d9d9] shadow-xl z-[100003] flex flex-col rounded-xl overflow-hidden pointer-events-auto dev-feedback-system"
        >
          {/* Compact Header */}
          <div className="h-11 flex items-center justify-between px-4 border-b border-[#f0f0f0] bg-[#fafafa]">
            <div className="flex items-center gap-2">
              <MessageSquare size={14} className="text-[#1677ff]" />
              <span className="text-[11px] font-bold text-[#000000d9] uppercase tracking-wider">Feedback List</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={onCopyForAI}
                className="p-1.5 hover:bg-[#0000000a] rounded transition-colors text-[#00000045] hover:text-[#1677ff]"
              >
                <Clipboard size={14} />
              </button>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-[#ff4d4f1a] rounded transition-colors text-[#00000045] hover:text-[#ff4d4f]"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Minimal Action Area */}
          <div className="p-2 border-b border-[#f0f0f0]">
            <button
              onClick={onToggleActive}
              className={cn(
                'w-full h-8 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2',
                isPicking
                  ? 'bg-[#1677ff] text-white shadow-sm'
                  : 'bg-[#f5f5f5] text-[#000000d9] hover:bg-[#e8e8e8] border border-[#d9d9d9]'
              )}
            >
              <MousePointer size={12} /> {isPicking ? 'Esc to Cancel' : 'Select Element'}
            </button>
          </div>

          {/* Minimal Content */}
          <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
            {feedback.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-[#00000025] space-y-2">
                <MessageSquare size={24} strokeWidth={1.5} />
                <p className="text-[9px] font-bold uppercase tracking-widest">No Feedback</p>
              </div>
            ) : (
              feedback.map((f) => (
                <div
                  key={f.id}
                  onClick={() => {
                    onSelect(selectedId === f.id ? null : f.id)
                    scrollToElement(f)
                  }}
                  className={cn(
                    'group p-3 rounded-lg border transition-all cursor-pointer relative',
                    f.status === 'resolved'
                      ? 'bg-[#fafafa] border-transparent opacity-60'
                      : selectedId === f.id
                        ? 'bg-white border-[#1677ff] shadow-sm'
                        : 'bg-white border-[#f0f0f0] hover:border-[#d9d9d9]'
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <div
                        className={cn(
                          'w-1.5 h-1.5 rounded-full shrink-0',
                          f.type === 'component' ? 'bg-purple-500' : 'bg-amber-500'
                        )}
                      />

                      <span className="text-[9px] font-mono text-[#00000045] truncate">{f.oid || f.selector}</span>
                    </div>
                    <div className="flex items-center gap-0.5 transition-opacity">
                      {f.source && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            ;(window as any).feedbackAPI.openInCode(f.source!)
                          }}
                          className="p-1.5 text-[#00000025] hover:text-[#1677ff] rounded hover:bg-[#1677ff0a]"
                          title="Open in Code"
                        >
                          <Code size={12} />
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onToggleResolve(f.id)
                        }}
                        className={cn(
                          'p-1.5 rounded hover:bg-[#00000005]',
                          f.status === 'resolved' ? 'text-[#52c41a]' : 'text-[#00000025] hover:text-[#52c41a]'
                        )}
                      >
                        <CheckCircle2 size={12} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onDelete(f.id)
                        }}
                        className="p-1.5 text-[#00000025] hover:text-[#ff4d4f] rounded hover:bg-[#ff4d4f0a]"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>

                  <p className="text-[11px] leading-relaxed text-[#000000d9] mb-1.5">{f.comment}</p>

                  {/* Simplified Replies */}
                  {f.replies.length > 0 && (
                    <div className="space-y-1 mt-2 pt-2 border-t border-[#f0f0f0]">
                      {f.replies.map((r, idx) => (
                        <div key={idx} className="bg-[#f5f5f5] p-2 rounded text-[10px] group/reply relative">
                          <div className="flex justify-between items-start">
                            <span className="font-bold text-[#1677ff]/70 uppercase text-[8px] block mb-0.5">
                              {r.role}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                onDeleteReply(f.id, idx)
                              }}
                              className="opacity-0 group-hover/reply:opacity-100 p-0.5 text-[#ff4d4f] hover:bg-[#ff4d4f10] rounded transition-opacity"
                            >
                              <X size={8} />
                            </button>
                          </div>
                          <p className="text-[#000000a6]">{r.text}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-2 flex justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setReplyingTo(replyingTo === f.id ? null : f.id)
                      }}
                      className="text-[9px] font-bold text-[#1677ff] hover:underline uppercase"
                    >
                      {replyingTo === f.id ? 'Cancel' : 'Reply'}
                    </button>
                  </div>

                  {replyingTo === f.id && (
                    <div className="mt-2 space-y-1" onClick={(e) => e.stopPropagation()}>
                      <textarea
                        autoFocus
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Write reply..."
                        className="w-full bg-white border border-[#d9d9d9] rounded p-2 text-[10px] focus:outline-none focus:border-[#1677ff] h-12 resize-none"
                      />

                      <button
                        onClick={() => handleAddReply(f.id)}
                        className="w-full bg-[#1677ff] text-white text-[10px] font-bold py-1 rounded hover:bg-[#4096ff]"
                      >
                        SEND
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
