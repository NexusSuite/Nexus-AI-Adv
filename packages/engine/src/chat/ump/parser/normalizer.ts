import { MAX_NEWLINES } from '../utils/constants'

export function normalizeWhitespace(content: string): string {
    let normalized = content.trim()

    normalized = normalized.replace(/[ \t]+/g, ' ')

    const newlineRegex = new RegExp(`(\\n\\s*){${MAX_NEWLINES + 1},}`, 'g')
    normalized = normalized.replace(newlineRegex, '\n\n')

    return normalized
}
