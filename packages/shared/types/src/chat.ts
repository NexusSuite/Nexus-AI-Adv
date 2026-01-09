export interface Block {
  id: string
  type: string
  displayMode: 'chip' | 'hidden' | 'inline' | 'card'
  data: any
  meta?: {
    [key: string]: any
  }
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  blocks?: Block[]
  contextNodeId?: string
  timestamp?: Date
  replyCount?: number
  replyTargetMessageId?: string
  highlights?: {
    text: string
    startIndex: number
    endIndex: number
    targetMessageId?: string
  }[]
  metadata?: {
    reliability?: {
      fact?: number
      speculation?: number
      analysis?: number
      search?: number
    }
    tokens?: number
    duration?: number
    writingMode?: 'streaming' | 'chunked' | 'full'
  }
  status?: 'sending' | 'sent' | 'delivered' | 'read'
  attachments?: Attachment[]
}

export interface ChatSection {
  id: string
  index: number
  messages: Message[]
  askMessages?: Message[]
  thirdMessages?: Message[]
  createdAt: Date
  summary?: string
  tags?: string[]
  contextType?: 'general' | 'labs' | 'editor' | 'blueprints' | 'ask' | 'development' | 'design'
  contextGroup?: 'recent' | 'ask' | 'archived'
}

export const MESSAGES_PER_SECTION = 20

export interface Attachment {
  id: string
  type: 'file' | 'image' | 'mention' | 'workflow' | 'task' | 'link' | 'reply' | 'ask'
  name: string
  payload?: any
  preview?: string
}

export interface ContextItem {
  id: string
  type: 'ask' | 'reply' | 'chip' | 'share' | 'image'
  text: string
  icon?: any
  timestamp?: Date
  data?: any
}
