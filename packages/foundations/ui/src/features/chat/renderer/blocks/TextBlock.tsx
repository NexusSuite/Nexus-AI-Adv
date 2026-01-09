interface TextBlockProps {
  data: {
    text: string
    name?: string
  }
}

export function TextBlock({ data }: TextBlockProps) {
  if (!data) return null
  const content = data?.text || ''
  return <span className="whitespace-pre-wrap select-text inline">{content}</span>
}

