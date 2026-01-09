import type { Block } from '@nexus/engine'
import { TextBlock } from './blocks/TextBlock'
import { LinkBlock } from './blocks/LinkBlock'
import { CodeBlock } from './blocks/CodeBlock'
import { FileBlock } from './blocks/FileBlock'
import { ImageBlock } from './blocks/ImageBlock'
import { LabsBlock } from './blocks/LabsBlock'
import { ChipBlock } from './blocks/ChipBlock'

interface BlockRendererProps {
  block: Block
  isUser?: boolean
  onAttachmentClick?: (item: any, allImages?: any[]) => void
  allBlocks?: Block[]
}

export function BlockRenderer({ block, isUser, onAttachmentClick, allBlocks }: BlockRendererProps) {
  if (!block) return null

  if (block.displayMode === 'chip' && block.type !== 'text') {
    return (
      <ChipBlock
        type={block.type}
        data={block.data}
        isUser={isUser}
        id={block.id}
        onAttachmentClick={onAttachmentClick}
        allBlocks={allBlocks}
        block={block}
      />
    )
  }

  switch (block.type as any) {
    case 'text':
    case 'pasted':
      return <TextBlock data={block.data} />
    case 'link':
      return <LinkBlock data={block.data} mode={block.displayMode} />
    case 'code':
      return <CodeBlock data={block.data} />
    case 'image':
      return <ImageBlock data={block.data} mode={block.displayMode} />
    case 'labs':
      return <LabsBlock data={block.data} />
    case 'file':
    case 'video':
    case 'audio':
      return <FileBlock data={block.data} type={block.type} />
    case 'reply':
    case 'mention':
    case 'workflow':
    case 'ask':
    case 'chip':
      return (
        <ChipBlock
          type={block.type}
          data={block.data}
          isUser={isUser}
          id={block.id}
          onAttachmentClick={onAttachmentClick}
          allBlocks={allBlocks}
          block={block}
        />
      )

    default:
      return null
  }
}

