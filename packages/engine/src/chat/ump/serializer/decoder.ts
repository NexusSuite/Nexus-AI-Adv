import { generateBlockId } from '../utils/id'

export function decodeClipboardData(data: string): any {
    try {
        const parsed = JSON.parse(data)
        if (parsed.v !== 1) return null

        return {
            content: parsed.content,
            blocks: parsed.blocks.map((b: any) => ({
                id: generateBlockId(),
                originalId: b.id,
                type: b.t,
                data: b.d,
                displayMode: b.m
            }))
        }
    } catch {
        return null
    }
}
