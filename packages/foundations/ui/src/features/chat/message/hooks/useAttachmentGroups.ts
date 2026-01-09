import { useMemo } from 'react'
import { Icons } from '@nexus/icons'
import { Block } from '@nexus/engine'
import { Attachment } from '@nexus/types'

export type AttachmentGroup = {
  label: string
  icon: any
  items: (Attachment | Block)[]
  color: string
}

export type AttachmentGroups = Record<string, AttachmentGroup>

const EMPTY_ARRAY: any[] = []

export function useAttachmentGroups(attachments: Attachment[] = EMPTY_ARRAY, blocks: Block[] = EMPTY_ARRAY) {
  const categories = useMemo(() => {
    const groups: AttachmentGroups = {
      media: { label: 'Media', icon: Icons.Image, items: [], color: 'text-blue-500' },
      files: { label: 'Files', icon: Icons.FileText, items: [], color: 'text-emerald-500' },
      tasks: { label: 'Tasks', icon: Icons.CheckCheck, items: [], color: 'text-amber-500' },
      replies: { label: 'Replies', icon: Icons.Reply, items: [], color: 'text-rose-500' },
      insights: { label: 'Insights', icon: Icons.BrainCircuit, items: [], color: 'text-cyan-500' },
      links: { label: 'Links', icon: Icons.ExternalLink, items: [], color: 'text-purple-500' },
      pasted: { label: 'Pasted', icon: Icons.FileText, items: [], color: 'text-slate-500' },
    }

    attachments.forEach((a) => {
      const type = a.type as string
      if (type === 'image' || type === 'video' || type === 'audio') groups.media.items.push(a)
      else if (type === 'file' || type === 'pdf' || type === 'document') groups.files.items.push(a)
      else if (type === 'workflow' || type === 'task') groups.tasks.items.push(a)
      else if (type === 'mention' || type === 'link') groups.links.items.push(a)
      else if (type !== 'reply' && type !== 'ask' && type !== 'labs') groups.files.items.push(a)
    })

    blocks.forEach((b) => {
      const type = b.type as string
      if (type === 'text') return // Ignore text blocks in attachment dock
      if (type === 'image' || type === 'video' || type === 'audio') groups.media.items.push(b)
      else if (type === 'link') groups.links.items.push(b)
      else if (type === 'workflow') groups.tasks.items.push(b)
      else if (type === 'file' || type === 'pasted' || type === 'code' || type === 'chip') {
        groups.files.items.push(b)
      } else if (type !== 'reply' && type !== 'ask' && type !== 'labs') {
        groups.files.items.push(b)
      }
    })

    return Object.entries(groups).filter(([key, group]) => 
      group.items.length > 0 && 
      key !== 'replies' && 
      key !== 'insights'
    )
  }, [attachments, blocks])

  const totalCount = useMemo(() => {
    return categories.reduce((acc, [_, g]) => acc + (g as AttachmentGroup).items.length, 0)
  }, [categories])

  return {
    categories,
    totalCount
  }
}
