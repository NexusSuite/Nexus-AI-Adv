import { useState, useRef, useEffect, useCallback } from 'react'
import { cn } from '@nexus/lib'

interface InlineEditProps {
  value: string
  onSubmit: (newValue: string) => void
  onCancel?: () => void
  className?: string
  selectAllOnFocus?: boolean
}

export function InlineEdit({ value, onSubmit, onCancel, className, selectAllOnFocus = true }: InlineEditProps) {
  const [editValue, setEditValue] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
      if (selectAllOnFocus) {
        inputRef.current.select()
      }
    }
  }, [selectAllOnFocus])

  const handleSubmit = useCallback(() => {
    if (editValue.trim()) {
      onSubmit(editValue.trim())
    } else {
      onCancel?.()
    }
  }, [editValue, onSubmit, onCancel])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit()
    } else if (e.key === 'Escape') {
      onCancel?.()
    }
  }

  return (
    <input
      ref={inputRef}
      value={editValue}
      onChange={(e) => setEditValue(e.target.value)}
      onBlur={handleSubmit}
      onKeyDown={handleKeyDown}
      onClick={(e) => e.stopPropagation()}
      className={cn('flex-1 bg-background border border-ring rounded px-1.5 py-0.5 text-sm outline-none', className)}
    />
  )
}
