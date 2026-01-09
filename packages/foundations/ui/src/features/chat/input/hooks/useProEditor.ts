import { useEffect, useRef, useState } from 'react'
import { EditorState } from '@codemirror/state'
import { EditorView, lineNumbers, highlightActiveLineGutter, placeholder as cmPlaceholder, dropCursor } from '@codemirror/view'
import { history } from '@codemirror/commands'
import { languages } from '@codemirror/language-data'
import { markdown } from '@codemirror/lang-markdown'
import { EditorTheme } from '../styles/theme'
import { chipsPlugin, insertChip } from '../utils/chips'
import { floatingMenuPlugin } from '../utils/menus'
import { directionCompartment, detectDirection, setDirection } from '../utils/direction'
import { useEditorKeymap } from './useEditorKeymap'
import { useEditorEvents } from './useEditorEvents'

interface UseProEditorProps {
  initialContent?: string
  placeholder?: string
  onChange?: (content: string) => void
  onSend?: (content: string) => void
  onUpdate?: (view: EditorView) => void
  editable?: boolean
  isFocusMode?: boolean
  theme?: 'normal' | 'ask'
}

export function useProEditor({
  initialContent = '',
  placeholder = 'Type a message...',
  onChange,
  onSend,
  onUpdate,
  editable = true,
  isFocusMode = false,
  theme = 'normal'
}: UseProEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const [isReady, setIsReady] = useState(false)
  const isManualDir = useRef(false)
  const lastStateRef = useRef('')

  const callbacksRef = useRef({ onChange, onSend, onUpdate })

  useEffect(() => {
    callbacksRef.current = { onChange, onSend, onUpdate }
  }, [onChange, onSend, onUpdate])

  const performSmartPaste = (view: EditorView) => {
    navigator.clipboard.readText().then(text => {
      if (text && text.trim()) {
        const trimmedText = text.trim()
        const isUrl = /^https?:\/\/[^\s$.?#].[^\s]*$/i.test(trimmedText)
        if (isUrl) {
          insertChip(view, {
            label: trimmedText.replace(/^https?:\/\/(www\.)?/, ''),
            type: 'link',
            content: trimmedText
          })
        } else {
          insertChip(view, { label: 'Pasted text', type: 'pasted', content: text })
        }
      }
    })
  }

  const editorKeymap = useEditorKeymap({
    onSend: (content) => callbacksRef.current.onSend?.(content),
    performSmartPaste,
    isManualDir,
    lastStateRef,
    isFocusMode
  })

  const editorEvents = useEditorEvents({
    performSmartPaste,
    isManualDir
  })

  useEffect(() => {
    if (!editorRef.current || viewRef.current) return

    const startState = EditorState.create({
      doc: initialContent,
      extensions: [
        directionCompartment.of(EditorView.contentAttributes.of({ dir: detectDirection(initialContent) })),
        ...(isFocusMode ? [lineNumbers(), highlightActiveLineGutter()] : []),
        history(),
        EditorView.lineWrapping,
        markdown({ codeLanguages: languages }),
        EditorTheme,
        chipsPlugin,
        floatingMenuPlugin,
        EditorView.updateListener.of((update) => {
          callbacksRef.current.onUpdate?.(update.view)

          if (update.docChanged) {
            const currentDoc = update.state.doc.toString()
            const prevDoc = update.startState.doc.toString()
            lastStateRef.current = currentDoc
            callbacksRef.current.onChange?.(currentDoc)

            if (!isManualDir.current && (prevDoc.length === 0 || currentDoc.length <= 1)) {
              if (currentDoc.length === 0) isManualDir.current = false
              setDirection(update.view, detectDirection(currentDoc))
            }
          }
        }),
        editorEvents,
        editorKeymap,
        cmPlaceholder(placeholder),
        EditorView.editable.of(editable),
        dropCursor()
      ].reverse()
    })

    const view = new EditorView({
      state: startState,
      parent: editorRef.current
    })

    view.dom.dir = detectDirection(initialContent)
    viewRef.current = view
    setIsReady(true)

    return () => {
      view.destroy()
      viewRef.current = null
      setIsReady(false)
    }
  }, [editorRef, placeholder, editable, isFocusMode])

  useEffect(() => {
    if (viewRef.current && initialContent !== lastStateRef.current && initialContent !== viewRef.current.state.doc.toString()) {
      viewRef.current.dispatch({
        changes: { from: 0, to: viewRef.current.state.doc.length, insert: initialContent }
      })
      lastStateRef.current = initialContent
      if (!isManualDir.current) {
        setDirection(viewRef.current, detectDirection(initialContent))
      }
    }
  }, [initialContent])

  return { editorRef, viewRef, isReady }
}
