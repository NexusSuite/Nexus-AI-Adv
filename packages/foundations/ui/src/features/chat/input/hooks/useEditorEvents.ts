import { EditorView } from '@codemirror/view'
import { EditorSelection } from '@codemirror/state'
import { insertChip } from '../utils/chips'
import { chipStore } from '../utils/chipStore'
import { setDirection } from '../utils/direction'

import { parseContent, handleSmartPaste, encodeMessage, decodeClipboardData, CLIPBOARD_DATA_TYPE, CLIPBOARD_HTML_TYPE, CLIPBOARD_TEXT_TYPE } from '@nexus/engine'

interface UseEditorEventsProps {
    performSmartPaste: (view: EditorView) => void
    isManualDir: React.MutableRefObject<boolean>
}

export function useEditorEvents({ performSmartPaste, isManualDir }: UseEditorEventsProps) {
    return EditorView.domEventHandlers({
        paste(event, view) {
            // 1. Try Nexus-specific clipboard data first
            const nexusData = event.clipboardData?.getData(CLIPBOARD_DATA_TYPE)
            if (nexusData) {
                const decoded = decodeClipboardData(nexusData)
                if (decoded) {
                    event.preventDefault()
                    let content = decoded.content

                    decoded.blocks.forEach((block: any) => {
                        if (block.displayMode === 'chip') {
                            const newId = chipStore.register(block.data)
                            const oldId = block.originalId
                            if (oldId) {
                                const escapedId = oldId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
                                content = content.replace(new RegExp(`\\(ref:${escapedId}\\)`, 'g'), `(ref:${newId})`)
                            }
                        }
                    })

                    view.dispatch(view.state.replaceSelection(content))
                    return true
                }
            }

            // 2. Try handling files (images, etc.)
            const files = event.clipboardData?.files
            if (files && files.length > 0) {
                event.preventDefault()
                Array.from(files).forEach(file => {
                    if (file.type.startsWith('image/')) {
                        const reader = new FileReader()
                        reader.onload = (e) => {
                            insertChip(view, { label: file.name, type: 'image', content: e.target?.result as string })
                        }
                        reader.readAsDataURL(file)
                    } else {
                        insertChip(view, { label: file.name, type: 'file', content: file.name })
                    }
                })
                return true
            }

            // 3. Smart paste for text
            const text = event.clipboardData?.getData('text/plain')
            if (text) {
                const result = handleSmartPaste(text)
                if (result.type === 'blocks' && result.blocks) {
                    event.preventDefault()
                    result.blocks.forEach(block => {
                        if (block.type === 'text') {
                            const { from, to } = view.state.selection.main
                            view.dispatch({
                                changes: { from, to, insert: block.data.text },
                                selection: { anchor: from + block.data.text.length }
                            })
                        } else {
                            insertChip(view, {
                                label: block.type === 'code' ? 'Code Block' : (block.data.title || block.type),
                                type: block.type as any,
                                content: block.type === 'code' ? block.data.code : block.data.url
                            })
                        }
                    })
                    return true
                }
            }

            return false // Let default paste handle simple text
        },
        keydown(event, view) {
            if (event.ctrlKey && event.shiftKey && (event.key === 'Control' || event.key === 'Shift')) {
                const currentDir = view.dom.dir || 'ltr'
                setDirection(view, currentDir === 'ltr' ? 'rtl' : 'ltr')
                isManualDir.current = true
                event.preventDefault()
                return true
            }

            if ((event.ctrlKey || event.metaKey) && event.altKey && event.code === 'KeyV') {
                event.preventDefault()
                performSmartPaste(view)
                return true
            }
            return false
        },
        copy(event, view) {
            const { from, to } = view.state.selection.main
            if (from === to) return false

            const rawText = view.state.doc.sliceString(from, to)
            const { blocks } = parseContent(rawText, (_type: string, id: string) => chipStore.get(id))

            const result = encodeMessage({
                id: `copy-${Date.now()}`,
                role: 'user',
                content: rawText,
                blocks,
                createdAt: new Date(),
                status: 'sent',
                sectionId: 'copy'
            } as any)

            event.clipboardData?.setData(CLIPBOARD_TEXT_TYPE, result.text)
            event.clipboardData?.setData(CLIPBOARD_HTML_TYPE, result.html)
            event.clipboardData?.setData(CLIPBOARD_DATA_TYPE, result.data)

            event.preventDefault()
            return true
        },
        cut(event, view) {
            const { from, to } = view.state.selection.main
            if (from === to) return false

            const rawText = view.state.doc.sliceString(from, to)
            const { blocks } = parseContent(rawText, (_type: string, id: string) => chipStore.get(id))

            const result = encodeMessage({
                id: `cut-${Date.now()}`,
                role: 'user',
                content: rawText,
                blocks,
                createdAt: new Date(),
                status: 'sent',
                sectionId: 'cut'
            } as any)

            event.clipboardData?.setData(CLIPBOARD_TEXT_TYPE, result.text)
            event.clipboardData?.setData(CLIPBOARD_HTML_TYPE, result.html)
            event.clipboardData?.setData(CLIPBOARD_DATA_TYPE, result.data)

            view.dispatch({ changes: { from, to, insert: '' } })
            event.preventDefault()
            return true
        },
        mousedown(event, view) {
            const target = event.target as HTMLElement
            const gutter = target.closest('.cm-gutters')
            if (gutter) {
                const rect = view.dom.getBoundingClientRect()
                const y = event.clientY - rect.top + view.scrollDOM.scrollTop
                const block = view.lineBlockAtHeight(y)
                if (block) {
                    const startLine = view.state.doc.lineAt(block.from)
                    const startPos = startLine.from
                    view.dispatch({
                        selection: EditorSelection.range(startLine.from, Math.min(startLine.to + 1, view.state.doc.length)),
                        scrollIntoView: true
                    })
                    const onMouseMove = (e: MouseEvent) => {
                        const curBlock = view.lineBlockAtHeight(e.clientY - rect.top + view.scrollDOM.scrollTop)
                        if (curBlock) {
                            const curLine = view.state.doc.lineAt(curBlock.from)
                            if (curLine.from < startPos) {
                                view.dispatch({ selection: EditorSelection.range(startPos, curLine.from) })
                            } else {
                                view.dispatch({ selection: EditorSelection.range(startPos, Math.min(curLine.to + 1, view.state.doc.length)) })
                            }
                        }
                    }
                    const onMouseUp = () => {
                        window.removeEventListener('mousemove', onMouseMove)
                        window.removeEventListener('mouseup', onMouseUp)
                    }
                    window.addEventListener('mousemove', onMouseMove)
                    window.addEventListener('mouseup', onMouseUp)
                    return true
                }
            }
            return false
        },
        drop(event, view) {
            const files = event.dataTransfer?.files
            if (files && files.length > 0) {
                event.preventDefault()
                Array.from(files).forEach(file => {
                    if (file.type.startsWith('image/')) {
                        const reader = new FileReader()
                        reader.onload = (e) => {
                            insertChip(view, { label: file.name, type: 'image', content: e.target?.result as string })
                        }
                        reader.readAsDataURL(file)
                    } else {
                        insertChip(view, { label: file.name, type: 'file', content: file.name })
                    }
                })
                return true
            }

            const chipData = event.dataTransfer?.getData('text/plain')
            const sourcePos = event.dataTransfer?.getData('application/x-nexus-chip-pos')
            if (chipData && chipData.includes('[chip:')) {
                event.preventDefault()
                const dropPos = view.posAtCoords({ x: event.clientX, y: event.clientY })
                if (dropPos === null) return false

                if (sourcePos) {
                    const from = parseInt(sourcePos)
                    view.dispatch({
                        changes: [
                            { from, to: from + chipData.length, insert: '' },
                            { from: dropPos, insert: chipData }
                        ],
                        selection: EditorSelection.cursor(dropPos > from ? dropPos : dropPos + chipData.length),
                        scrollIntoView: true
                    })
                    return true
                }
            }
            return false
        },
        dragover(event, view) {
            const rect = view.scrollDOM.getBoundingClientRect()
            const threshold = 40
            const speed = 10

            if (event.clientY < rect.top + threshold) {
                view.scrollDOM.scrollTop -= speed
            } else if (event.clientY > rect.bottom - threshold) {
                view.scrollDOM.scrollTop += speed
            }
            return false
        }
    })
}
