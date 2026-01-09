import { normalizeWhitespace } from './normalizer'
import { tokenize } from './tokenizer'
import { buildBlocksFromTokens, BlockDataResolver } from './builder'
import { Block } from '../schemas/block.schema'

export function parseContent(content: string, resolver?: BlockDataResolver): { normalizedContent: string; blocks: Block[] } {
    const normalizedContent = normalizeWhitespace(content)
    const tokens = tokenize(normalizedContent)
    const initialBlocks = buildBlocksFromTokens(tokens, resolver)

    const finalBlocks: Block[] = []

    initialBlocks.forEach(block => {
        finalBlocks.push(block)

        if (block.type === 'pasted' && block.data?.text) {
            const nested = parseContent(block.data.text, resolver)
            nested.blocks.forEach(nb => {
                if (nb.type !== 'text') {
                    finalBlocks.push({
                        ...nb,
                        displayMode: 'chip',
                        meta: { ...nb.meta, groupId: block.id }
                    })
                }
            })
        }
    })

    return {
        normalizedContent,
        blocks: finalBlocks
    }
}
