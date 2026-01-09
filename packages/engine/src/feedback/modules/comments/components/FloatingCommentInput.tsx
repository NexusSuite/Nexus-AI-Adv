import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X, Target, Save } from 'lucide-react'

interface FloatingCommentInputProps {
  element: HTMLElement
  value: string
  onChange: (val: string) => void
  onSave: () => void
  onCancel: () => void
  isEditing?: boolean
}

export function FloatingCommentInput({
  element,
  value,
  onChange,
  onSave,
  onCancel,
  isEditing,
}: FloatingCommentInputProps) {
  const rect = element.getBoundingClientRect()
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Calculate position: preferred below, if no space then above
  const top = rect.bottom + window.scrollY + 10
  const left = rect.left + window.scrollX

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="fixed z-[100000] w-72 bg-white border border-[#d9d9d9] shadow-2xl p-4 rounded-xl dev-feedback-system"
      style={{
        top: Math.min(top, window.innerHeight - 200),
        left: Math.max(10, Math.min(left, window.innerWidth - 300)),
      }}
    >
      <div className="flex items-center justify-between mb-3 text-[10px] font-bold text-[#00000085] uppercase tracking-widest">
        <span className="flex items-center gap-1.5">
          <Target size={12} className="text-[#1677ff]" /> {isEditing ? 'Edit Comment' : 'New Comment'}
        </span>
        <button onClick={onCancel} className="hover:text-[#ff4d4f]">
          <X size={14} />
        </button>
      </div>

      <textarea
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="What's your feedback?..."
        className="w-full bg-white border border-[#d9d9d9] rounded-lg p-3 text-xs focus:outline-none focus:border-[#1677ff] h-24 mb-3 text-[#000000d9]"
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) onSave()
        }}
      />

      <button
        onClick={onSave}
        className="w-full bg-[#1677ff] text-white text-[11px] font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-[#4096ff] transition-all shadow-sm"
      >
        <Save size={14} /> {isEditing ? 'UPDATE FEEDBACK' : 'SAVE FEEDBACK'}
      </button>
    </motion.div>
  )
}
