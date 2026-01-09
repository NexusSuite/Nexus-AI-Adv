import { UnifiedMessage } from '../schemas/message.schema'

export interface ClipboardResult {
    text: string
    html: string
    data: string
}

export function encodeMessage(message: UnifiedMessage): ClipboardResult {
    const safeBlocks = message.blocks || []
    const text = serializeToText({ ...message, blocks: safeBlocks })
    const html = serializeToHtml({ ...message, blocks: safeBlocks })
    const data = JSON.stringify({
        v: 1,
        id: message.id,
        role: message.role,
        content: message.content || '',
        blocks: safeBlocks.map(b => ({
            id: b.id,
            t: b.type,
            d: b.data,
            m: b.displayMode
        }))
    })

    return { text, html, data }
}

function serializeToText(message: UnifiedMessage): string {
    let output = message.content || ''
    const blocks = message.blocks || []

    if (blocks.length > 0) {
        const attachments = blocks.filter(b => b.type !== 'text')
        if (attachments.length > 0) {
            output += '\n\n📎 Attachments:\n'
            attachments.forEach(b => {
                output += `  • [${b.type.toUpperCase()}] ${b.data.name || b.data.url || b.data.username || ''}\n`
            })
        }
    }

    return output
}

function serializeToHtml(message: UnifiedMessage): string {
    const content = message.content || ''
    const blocks = message.blocks || []
    let html = `<div class="nexus-message" data-role="${message.role}">`
    html += `<p>${content.replace(/\n/g, '<br>')}</p>`

    if (blocks.length > 0) {
        html += '<ul class="nexus-attachments">'
        blocks.forEach(b => {
            if (b.type === 'text') return
            html += `<li><strong>[${b.type.toUpperCase()}]</strong> ${b.data?.name || b.data?.url || ''}</li>`
        })
        html += '</ul>'
    }

    html += '</div>'
    return html
}
