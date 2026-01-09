import { Block, BlockSchema } from '../schemas/block.schema'
import { Token } from './tokenizer'
import { generateBlockId } from '../utils/id'

export type BlockDataResolver = (type: string, id: string) => any

export function buildBlocksFromTokens(tokens: Token[], resolver?: BlockDataResolver): Block[] {
    return tokens.map((token, index) => {
        const blockBase = {
            id: generateBlockId(),
            meta: { position: index }
        }

        switch (token.type) {
            case 'url':
                return BlockSchema.parse({
                    ...blockBase,
                    type: 'link',
                    displayMode: 'inline',
                    data: { url: token.value }
                })
            case 'code':
                return BlockSchema.parse({
                    ...blockBase,
                    type: 'code',
                    displayMode: 'card',
                    data: {
                        code: token.meta?.content,
                        language: token.meta?.language
                    }
                })
            case 'mention':
                return BlockSchema.parse({
                    ...blockBase,
                    type: 'mention',
                    displayMode: 'inline',
                    data: { username: token.meta?.username }
                })
            case 'chip':
                const chipId = token.meta?.refId
                const chipType = token.meta?.chipType || 'chip'
                const resolved = resolver ? resolver(chipType, chipId) : null

                let extraData: any = {}
                if (resolved) {
                    extraData = { ...resolved }
                    // Special intelligent mapping based on what we're resolving
                    if (resolved.content) {
                        if (chipType === 'image') extraData.preview = resolved.content
                        else if (chipType === 'link' || chipType === 'file') extraData.url = resolved.content
                        else if (chipType === 'text' || chipType === 'pasted') extraData.text = resolved.content
                    }
                }

                return BlockSchema.parse({
                    ...blockBase,
                    type: chipType,
                    displayMode: 'chip',
                    data: {
                        fileId: chipId,
                        name: token.meta?.label,
                        text: (resolved?.content && (chipType === 'pasted' || chipType === 'text'))
                            ? resolved.content
                            : token.value,
                        ...extraData
                    }
                })
            case 'text':
            default:
                return BlockSchema.parse({
                    ...blockBase,
                    type: 'text',
                    displayMode: 'inline',
                    data: { text: token.value }
                })
        }
    })
}
