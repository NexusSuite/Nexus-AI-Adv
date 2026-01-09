import { z } from 'zod'
import { BlockSchema } from './block.schema'

export const MessageSchema = z.object({
    id: z.string(),
    version: z.number().default(1),
    role: z.enum(['user', 'assistant']),
    content: z.string(),
    blocks: z.array(BlockSchema),
    createdAt: z.date(),
    editedAt: z.date().optional(),
    replyToId: z.string().optional(),
    threadId: z.string().optional(),
    sectionId: z.string(),
    status: z.enum(['draft', 'sending', 'sent', 'delivered', 'read', 'failed']),
    metadata: z.object({
        model: z.string().optional(),
        tokens: z.number().optional(),
        duration: z.number().optional(),
        reliability: z.object({
            fact: z.number().optional(),
            speculation: z.number().optional(),
            analysis: z.number().optional(),
            search: z.number().optional()
        }).optional()
    }).optional()
})

export type UnifiedMessage = z.infer<typeof MessageSchema>
