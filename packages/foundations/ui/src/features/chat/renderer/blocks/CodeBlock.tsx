import { Icons } from '@nexus/icons'

interface CodeBlockProps {
  data: {
    code: string
    language?: string
  }
}

export function CodeBlock({ data }: CodeBlockProps) {
  if (!data) return null

  const handleCopy = async () => {
    try {
      if (typeof window !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(data?.code || '')
      } else {
        throw new Error('Clipboard API not available')
      }
    } catch (err) {
      console.error('Clipboard writeText failed', err)
      try {
        const textArea = document.createElement('textarea')
        textArea.value = data?.code || ''
        textArea.style.position = 'fixed'
        textArea.style.left = '-9999px'
        textArea.style.top = '0'
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        document.execCommand('copy')
        textArea.remove()
      } catch (fallbackErr) {
        console.error('Final fallback copy failed', fallbackErr)
      }
    }
  }

  return (
    <div className="group relative my-3 rounded-xl border border-border/40 overflow-hidden bg-muted/30">
      <div className="flex items-center justify-between px-4 py-2 bg-muted/50 border-b border-border/40">
        <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
          <Icons.Terminal size={12} />
          {data?.language || 'text'}
        </div>
        <button
          onClick={handleCopy}
          className="p-1 hover:bg-background rounded-md transition-colors text-muted-foreground hover:text-foreground"
        >
          <Icons.Copy size={12} />
        </button>
      </div>
      <div className="p-4 overflow-x-auto custom-scrollbar">
        <pre className="text-[12px] font-mono leading-relaxed">
          <code>{data?.code || ''}</code>
        </pre>
      </div>
    </div>
  )
}

