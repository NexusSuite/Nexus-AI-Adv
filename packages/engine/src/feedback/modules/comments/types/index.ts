export interface FeedbackReply {
    role: 'user' | 'assistant'
    text: string
    timestamp: string
}

export interface FeedbackEntry {
    id: string
    timestamp: string
    comment: string
    selector: string
    oid?: string
    status: 'open' | 'resolved'
    replies: FeedbackReply[]
    pathname: string
    source?: {
        filePath: string
        line: number
        column?: number
    }
    type?: 'element' | 'component'
    fingerprint?: string
}

declare global {
    interface Window {
        feedbackAPI: {
            save: (feedback: FeedbackEntry[]) => Promise<void>
            load: () => Promise<FeedbackEntry[]>
            openInCode: (data: { filePath: string; line?: number; column?: number }) => Promise<void>
            onChanged: (callback: () => void) => () => void
        }
    }
}
