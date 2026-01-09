import { forwardRef, useImperativeHandle, useEffect } from 'react'
import { cn } from '@nexus/lib'
import { chipStore } from '@nexus/engine'
import { useProEditor } from '../hooks/useProEditor'
import { insertChip } from '../utils/chips'
import { ProEditorRef, ProEditorProps as BaseProEditorProps, ActiveChip, ChipData } from '../types'

interface ProEditorProps extends BaseProEditorProps {
  isFocusMode?: boolean
  theme?: 'normal' | 'ask'
}

export const ProEditor = forwardRef<ProEditorRef, ProEditorProps>(
  (
    {
      className,
      placeholder,
      initialContent,
      minHeight = '25px',
      maxHeight = '300px',
      onSend,
      onChange,
      onUpdate,
      isFocusMode,
      theme = 'normal',
    },
    ref
  ) => {
    const handleEditorChange = (val: string) => {
      onChange?.(val)
    }

    const { editorRef, viewRef } = useProEditor({
      initialContent,
      placeholder,
      onSend,
      onChange: handleEditorChange,
      onUpdate,
      isFocusMode,
      theme,
    })

    useImperativeHandle(ref, () => ({
      insertChip: (data: ChipData) => {
        if (viewRef.current) insertChip(viewRef.current, data)
      },
      focus: () => viewRef.current?.focus(),
      getContent: () => viewRef.current?.state.doc.toString() || '',
      getCursorCoords: () => {
        if (!viewRef.current) return null
        const pos = viewRef.current.state.selection.main.head
        const coords = viewRef.current.coordsAtPos(pos)
        return coords ? { x: coords.left, y: coords.top } : null
      },
      getSelection: () => {
        if (!viewRef.current) return null
        const { from, to } = viewRef.current.state.selection.main
        if (from === to) return null
        return { from, to, text: viewRef.current.state.doc.sliceString(from, to) }
      },
    }))

    const handleUpdateChipTitle = (newTitle: string, activeChip: ActiveChip) => {
      if (!viewRef.current || !activeChip.refId) return
      const raw = `[${newTitle}][chip:${activeChip.type}](ref:${activeChip.refId})`
      viewRef.current.dispatch({
        changes: { from: activeChip.from, to: activeChip.to, insert: raw },
      })
    }

    const handleUpdateChipContent = (newContent: string, activeChip: ActiveChip) => {
      if (!viewRef.current || !activeChip.refId) return
      // Update the store first
      chipStore.update(activeChip.refId, {
        type: activeChip.type as any,
        content: newContent
      })
      // The raw text in editor doesn't change for content update if it's using ref:id
      // But we might need to trigger a re-render of the decoration if needed
      // Actually, since it's a ref, the title doesn't change, so the raw text is same
      const raw = `[${activeChip.label}][chip:${activeChip.type}](ref:${activeChip.refId})`
      viewRef.current.dispatch({
        changes: { from: activeChip.from, to: activeChip.to, insert: raw },
      })
    }

    useEffect(() => {
      const onTitleUpdate = (e: any) => {
        const { activeChip, title } = e.detail
        if (activeChip.isFromEditor) {
          handleUpdateChipTitle(title, activeChip)
        }
      }
      const onContentUpdate = (e: any) => {
        const { activeChip, content } = e.detail
        if (activeChip.isFromEditor) {
          handleUpdateChipContent(content, activeChip)
        }
      }

      window.addEventListener('update-chip-title', onTitleUpdate)
      window.addEventListener('update-chip-content', onContentUpdate)
      return () => {
        window.removeEventListener('update-chip-title', onTitleUpdate)
        window.removeEventListener('update-chip-content', onContentUpdate)
      }
    }, [])

    return (
      <div
        data-pro-editor="true"
        className={cn('relative w-full group/editor', className)}
        style={
          {
            '--editor-primary': theme === 'ask' ? 'var(--amber-500)' : 'var(--primary)',
            '--editor-glow': theme === 'ask' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(var(--primary), 0.1)',
          } as React.CSSProperties
        }
      >
        <div
          ref={editorRef}
          className="h-full w-full overflow-auto custom-scrollbar"
          style={{ minHeight, maxHeight }}
        />
      </div>
    )
  }
)

ProEditor.displayName = 'ProEditor'
