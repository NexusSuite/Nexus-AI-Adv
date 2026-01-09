export type TokenType = 'text' | 'url' | 'mention' | 'code' | 'chip'

export interface Token {
    type: TokenType
    value: string
    start: number
    end: number
    meta?: Record<string, any>
}

const CHIP_REGEX = /\[([^\]]+)\]\[chip:([^\]]+)\]\(ref:([^)]+)\)/g
const URL_REGEX = /https?:\/\/[^\s$.?#].[^\s]*/gi
const MENTION_REGEX = /@([a-zA-Z0-9_-]+)/g
const CODE_BLOCK_REGEX = /```(\w+)?\n([\s\S]*?)```/g

export function tokenize(content: string): Token[] {
    const tokens: Token[] = []

    const matches: { start: number; end: number; type: TokenType; value: string; meta?: any }[] = []

    let match

    // 1. Code Blocks (Highest Priority)
    while ((match = CODE_BLOCK_REGEX.exec(content)) !== null) {
        matches.push({
            start: match.index,
            end: match.index + match[0].length,
            type: 'code',
            value: match[0],
            meta: {
                language: match[1],
                content: match[2]
            }
        })
    }

    // 2. Chips
    while ((match = CHIP_REGEX.exec(content)) !== null) {
        if (isOverlapping(match.index, matches)) continue
        matches.push({
            start: match.index,
            end: match.index + match[0].length,
            type: 'chip',
            value: match[0],
            meta: {
                label: match[1],
                chipType: match[2],
                refId: match[3]
            }
        })
    }

    // 3. Mentions
    while ((match = MENTION_REGEX.exec(content)) !== null) {
        if (isOverlapping(match.index, matches)) continue
        matches.push({
            start: match.index,
            end: match.index + match[0].length,
            type: 'mention',
            value: match[0],
            meta: {
                username: match[1]
            }
        })
    }

    // 4. URLs
    URL_REGEX.lastIndex = 0
    while ((match = URL_REGEX.exec(content)) !== null) {
        if (isOverlapping(match.index, matches)) continue
        matches.push({
            start: match.index,
            end: match.index + match[0].length,
            type: 'url',
            value: match[0]
        })
    }

    matches.sort((a, b) => a.start - b.start)

    let lastIndex = 0
    for (const m of matches) {
        if (m.start > lastIndex) {
            tokens.push({
                type: 'text',
                value: content.slice(lastIndex, m.start),
                start: lastIndex,
                end: m.start
            })
        }
        tokens.push(m)
        lastIndex = m.end
    }

    if (lastIndex < content.length) {
        tokens.push({
            type: 'text',
            value: content.slice(lastIndex),
            start: lastIndex,
            end: content.length
        })
    }

    return tokens
}

function isOverlapping(pos: number, matches: { start: number; end: number }[]) {
    return matches.some(m => pos >= m.start && pos < m.end)
}
