import { z } from 'zod'

export const TextBlockDataSchema = z.object({
    text: z.string()
})

export const CodeBlockDataSchema = z.object({
    code: z.string(),
    language: z.string().optional(),
    title: z.string().optional()
})

export const LinkBlockDataSchema = z.object({
    url: z.string().url(),
    title: z.string().optional(),
    description: z.string().optional(),
    thumbnail: z.string().optional()
})

export const FileBlockDataSchema = z.object({
    fileId: z.string(),
    name: z.string(),
    size: z.number().optional(),
    mimeType: z.string().optional(),
    url: z.string().optional()
})

export const ImageBlockDataSchema = FileBlockDataSchema.extend({
    width: z.number().optional(),
    height: z.number().optional(),
    preview: z.string().optional()
})

export const ReplyBlockDataSchema = z.object({
    messageId: z.string(),
    contentPreview: z.string(),
    role: z.enum(['user', 'assistant'])
})

export const LabsBlockDataSchema = z.object({
    experimentId: z.string(),
    name: z.string(),
    result: z.any()
})

export const BlockSchema = z.object({
    id: z.string(),
    type: z.enum([
        'text',
        'code',
        'link',
        'mention',
        'file',
        'image',
        'video',
        'audio',
        'reply',
        'quote',
        'labs',
        'workflow',
        'pasted',
        'chip',
        'ask'
    ]),
    displayMode: z.enum(['inline', 'chip', 'card', 'hidden']),
    data: z.any(),
    meta: z.object({
        position: z.number().optional(),
        groupId: z.string().optional(),
        collapsed: z.boolean().optional()
    }).optional()
})

export type TextBlockData = z.infer<typeof TextBlockDataSchema>
export type CodeBlockData = z.infer<typeof CodeBlockDataSchema>
export type LinkBlockData = z.infer<typeof LinkBlockDataSchema>
export type FileBlockData = z.infer<typeof FileBlockDataSchema>
export type ImageBlockData = z.infer<typeof ImageBlockDataSchema>
export type ReplyBlockData = z.infer<typeof ReplyBlockDataSchema>
export type LabsBlockData = z.infer<typeof LabsBlockDataSchema>
export type Block = z.infer<typeof BlockSchema>
