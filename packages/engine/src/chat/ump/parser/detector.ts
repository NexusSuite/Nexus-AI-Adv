import LinkifyIt, { Match } from 'linkify-it'
const linkify = new (LinkifyIt as any)()

export interface DetectionResult {
    url: string
    index: number
    lastIndex: number
}

export function detectUrls(text: string): DetectionResult[] {
    const matches = linkify.match(text) as Match[] | null
    if (!matches) return []

    return matches.map((m: Match) => ({
        url: m.url,
        index: m.index,
        lastIndex: m.lastIndex
    }))
}

export interface CodeBlockResult {
    content: string
    language: string
    index: number
    lastIndex: number
}

export function detectCodeBlocks(text: string): CodeBlockResult[] {
    const results: CodeBlockResult[] = []
    
    // 1. Check for markdown-style code blocks first
    const markdownRegex = /```(\w+)?\n([\s\S]*?)```/g
    let match
    while ((match = markdownRegex.exec(text)) !== null) {
        results.push({
            content: match[2].trim(),
            language: match[1] || 'text',
            index: match.index,
            lastIndex: match.index + match[0].length
        })
    }

    // 2. If no markdown blocks, look for indentation-based or large chunks that look like code
    // This is more complex, for now let's stick to markdown blocks and then the existing whole-text detection
    
    return results
}

export interface CodeDetectionResult {
    language: string
    isLikelyCode: boolean
    confidence: number
}

export function detectCode(text: string): CodeDetectionResult {
    const indicators = {
        javascript: /[=;{}()\[\]]|const |let |var |function |import |export |=>/,
        html: /<[a-z][\s\S]*>|<\/[a-z]>|<!DOCTYPE/i,
        css: /[a-z-]+\s*:\s*[^;]+;|@media|{[^}]+}/,
        python: /def |class |import |print\(|if __name__ == "__main__":/,
        sql: /SELECT |INSERT |UPDATE |DELETE |FROM |WHERE |JOIN /i
    }

    let bestLang = 'text'
    let maxScore = 0

    for (const [lang, regex] of Object.entries(indicators)) {
        const matches = text.match(new RegExp(regex, 'g'))
        const score = matches ? matches.length : 0
        if (score > maxScore) {
            maxScore = score
            bestLang = lang
        }
    }

    // Heuristics for "is likely code"
    const hasManySpecialChars = (text.match(/[{}()\[\];=<>]/g) || []).length > text.length * 0.05
    const hasLineBreaks = text.includes('\n')
    const confidence = Math.min(maxScore / 5, 1)

    return {
        language: bestLang,
        isLikelyCode: (maxScore >= 3 || hasManySpecialChars) && hasLineBreaks,
        confidence
    }
}
