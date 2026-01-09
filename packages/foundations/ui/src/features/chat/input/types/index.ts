import { EditorView } from '@codemirror/view'

export type ChipType = 'file' | 'image' | 'text' | 'link' | 'pasted' | 'code'

export interface ChipData {
    label: string
    type: ChipType
    content: string
}

export interface ActiveChip {
    label: string
    type: ChipType
    content: string
    from: number
    to: number
    rect: DOMRect
    refId?: string
}

export interface ProEditorRef {
    insertChip: (data: ChipData) => void
    focus: () => void
    getContent: () => string
    getCursorCoords: () => { x: number, y: number } | null
    getSelection: () => { from: number, to: number, text: string } | null
}

export interface ProEditorProps {
    initialContent?: string
    placeholder?: string
    onChange?: (val: string) => void
    onSend?: (val: string) => void
    onUpdate?: (view: EditorView) => void
    className?: string
    minHeight?: string
    maxHeight?: string
}
