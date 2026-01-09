export type BlockDisplayMode = 'inline' | 'chip' | 'card' | 'hidden'

export type BlockType =
    | 'text'
    | 'code'
    | 'link'
    | 'mention'
    | 'file'
    | 'image'
    | 'video'
    | 'audio'
    | 'reply'
    | 'quote'
    | 'labs'
    | 'workflow'
    | 'pasted'
    | 'chip'

export type MessageRole = 'user' | 'assistant'

export type MessageStatus = 'draft' | 'sending' | 'sent' | 'delivered' | 'read' | 'failed'

export interface ReliabilityMetrics {
    fact?: number
    speculation?: number
    analysis?: number
    search?: number
}

export interface ChipData {
    label: string
    type: string
    content: string
    [key: string]: any
}
