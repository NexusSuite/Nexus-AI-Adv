import { detectUrls, detectCode, detectCodeBlocks } from '../ump/parser/detector'
import { Block } from '../ump/schemas/block.schema'
import { generateId } from '../ump/utils/id'

export interface SmartPasteResult {
  type: 'text' | 'blocks'
  content: string
  blocks?: Block[]
}

export function handleSmartPaste(text: string): SmartPasteResult {
  // 1. Check if it's purely code (whole text)
  const codeDetection = detectCode(text)
  if (codeDetection.isLikelyCode && text.length > 20 && !text.includes('```')) {
    return {
      type: 'blocks',
      content: '',
      blocks: [{
        id: generateId(),
        type: 'code',
        data: {
          code: text,
          language: codeDetection.language
        },
        displayMode: 'card'
      }]
    }
  }

  // 2. Check if it's purely a URL
  const urls = detectUrls(text)
  if (urls.length === 1 && urls[0].url === text.trim()) {
    return {
      type: 'blocks',
      content: '',
      blocks: [{
        id: generateId(),
        type: 'link',
        data: {
          url: urls[0].url,
          title: urls[0].url
        },
        displayMode: 'chip'
      }]
    }
  }

  // 3. Mixed content detection and splitting (Code Blocks, URLs, Text)
  const codeBlocks = detectCodeBlocks(text)
  
  if (codeBlocks.length > 0 || urls.length > 0) {
    const blocks: Block[] = []
    
    // Combine all tokens (code blocks and URLs)
    const tokens: Array<{ type: 'code' | 'link', start: number, end: number, data: any }> = [
      ...codeBlocks.map(b => ({ type: 'code' as const, start: b.index, end: b.lastIndex, data: b })),
      ...urls.map(u => ({ type: 'link' as const, start: u.index, end: u.lastIndex, data: u }))
    ].sort((a, b) => a.start - b.start)

    // Remove overlapping tokens (prefer code blocks over URLs if they overlap)
    const filteredTokens: typeof tokens = []
    let lastEnd = 0
    for (const token of tokens) {
      if (token.start >= lastEnd) {
        filteredTokens.push(token)
        lastEnd = token.end
      }
    }

    let lastIndex = 0
    filteredTokens.forEach(token => {
      // Add text before token
      if (token.start > lastIndex) {
        const textBefore = text.substring(lastIndex, token.start).trim()
        if (textBefore) {
          blocks.push({
            id: generateId(),
            type: 'text',
            data: { text: textBefore },
            displayMode: 'inline'
          })
        }
      }

      // Add token block
      if (token.type === 'code') {
        blocks.push({
          id: generateId(),
          type: 'code',
          data: {
            code: token.data.content,
            language: token.data.language
          },
          displayMode: 'card'
        })
      } else {
        blocks.push({
          id: generateId(),
          type: 'link',
          data: {
            url: token.data.url,
            title: token.data.url
          },
          displayMode: 'chip'
        })
      }

      lastIndex = token.end
    })

    // Add remaining text
    if (lastIndex < text.length) {
      const remainingText = text.substring(lastIndex).trim()
      if (remainingText) {
        blocks.push({
          id: generateId(),
          type: 'text',
          data: { text: remainingText },
          displayMode: 'inline'
        })
      }
    }

    if (blocks.length > 0) {
      return {
        type: 'blocks',
        content: '',
        blocks
      }
    }
  }

  // 4. Default: just text
  return {
    type: 'text',
    content: text
  }
}
