import { keymap } from '@codemirror/view'
import { EditorView } from '@codemirror/view'
import { insertChip } from '../utils/chips'
import { setDirection } from '../utils/direction'

interface UseEditorKeymapProps {
    onSend?: (content: string) => void
    performSmartPaste: (view: EditorView) => void
    isManualDir: React.MutableRefObject<boolean>
    lastStateRef: React.MutableRefObject<string>
    isFocusMode: boolean
}

export function useEditorKeymap({ onSend, performSmartPaste, isManualDir, lastStateRef, isFocusMode }: UseEditorKeymapProps) {
    return keymap.of([
        {
            key: 'Mod-Enter',
            run: (view) => {
                const content = view.state.doc.toString()
                if (content.trim()) {
                    onSend?.(content)
                    window.dispatchEvent(new CustomEvent('close-chip-card'))
                    view.dispatch({ changes: { from: 0, to: content.length, insert: '' } })
                    isManualDir.current = false
                    lastStateRef.current = ''
                    return true
                }
                return false
            }
        },
        {
            key: 'Enter',
            run: (view) => {
                if (!isFocusMode) {
                    // Send on Enter (unless Shift held - but keymap specific handles Enter, Shift-Enter is usually default newline)
                    // Actually CodeMirror keymap for 'Enter' overrides default. 
                    // Usually Shift-Enter needed for newline in chat apps.
                    // If we want Shift-Enter for newline, we shouldn't capture 'Enter' here if modifier is shift.
                    // But 'Enter' key specifier usually catches simple Enter.

                    const content = view.state.doc.toString()
                    if (content.trim()) {
                        onSend?.(content)
                        window.dispatchEvent(new CustomEvent('close-chip-card'))
                        view.dispatch({ changes: { from: 0, to: content.length, insert: '' } })
                        isManualDir.current = false
                        lastStateRef.current = ''
                        return true
                    }
                }
                // In Focus Mode, or if empty: Insert newline
                view.dispatch(view.state.replaceSelection('\n'))
                return true
            },
            shift: (view) => {
                view.dispatch(view.state.replaceSelection('\n'))
                return true
            }
        },
        {
            key: 'Mod-Alt-d',
            run: (view) => {
                const { from, to } = view.state.selection.main
                if (from === to) return false
                const text = view.state.doc.sliceString(from, to)
                insertChip(view, { 
                    label: text.length > 20 ? text.substring(0, 20) + '...' : text, 
                    type: 'text', 
                    content: text 
                })
                return true
            }
        },
        {
            key: 'Mod-Alt-v',
            run: (view) => {
                performSmartPaste(view)
                return true
            }
        },
        {
            key: 'Mod-q',
            run: (view) => {
                const currentDir = view.dom.dir || 'ltr'
                setDirection(view, currentDir === 'ltr' ? 'rtl' : 'ltr')
                isManualDir.current = true
                return true
            }
        }
    ])
}
