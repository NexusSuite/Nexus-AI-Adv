import { useMemo } from 'react'
import { Message, Attachment, Block } from '@nexus/types'

export interface InsightsData {
  media: Attachment[]
  links: Attachment[]
  code: Block[]
}

export function useInsights(messages: Message[]): InsightsData {
  return useMemo(() => {
    const media: Attachment[] = []
    const links: Attachment[] = []
    const code: Block[] = []

    messages.forEach((msg) => {
      // Extract from attachments
      if (msg.attachments) {
        msg.attachments.forEach((at) => {
          if (at.type === 'image' || at.type === 'file') {
            media.push(at)
          } else if (at.type === 'link') {
            links.push(at)
          }
        })
      }

      // Extract from blocks
      if (msg.blocks) {
        msg.blocks.forEach((block) => {
          if (block.type === 'code') {
            code.push(block)
          }
          // Some blocks might be images/files too depending on parser
          if (block.type === 'image' || block.type === 'file') {
            // Convert block to attachment-like structure if needed, 
            // but for now let's stick to standard types
          }
        })
      }
    })

    return {
      media,
      links,
      code
    }
  }, [messages])
}
