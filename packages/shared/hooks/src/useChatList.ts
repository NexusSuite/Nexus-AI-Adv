import { useMemo } from 'react'
import { ChatSection } from '@nexus/types'
import { ContextType } from '@nexus/config'

interface UseChatListProps {
  sections: ChatSection[]
  activeContext?: ContextType | null
  searchQuery?: string
}

export function useChatList({ sections, activeContext, searchQuery }: UseChatListProps) {
  // Determine view mode
  const view = useMemo(() => {
    if (searchQuery) return 'global-search'
    if (activeContext) return 'detail'
    return 'root'
  }, [searchQuery, activeContext])

  // Filter and group sections
  const filteredSections = useMemo(() => {
    let result = sections

    if (activeContext) {
      if (activeContext === 'ask') {
        result = result.filter((s) => s.contextType === 'ask' || (s.askMessages && s.askMessages.length > 0))
      } else {
        result = result.filter((s) => (s.contextType || 'general') === activeContext)
      }
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (s) =>
          s.summary?.toLowerCase().includes(q) ||
          s.tags?.some((t) => t.toLowerCase().includes(q))
      )
    }

    return result
  }, [sections, activeContext, searchQuery])

  const groupedSections = useMemo(() => {
    if (view === 'root') return []

    const groups: Record<string, { label: string; items: ChatSection[] }> = {
      today: { label: 'Today', items: [] },
      yesterday: { label: 'Yesterday', items: [] },
      previous: { label: 'Previous', items: [] },
    }

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    filteredSections.forEach((section) => {
      const date = new Date(section.createdAt)
      if (date >= today) {
        groups.today.items.push(section)
      } else if (date >= yesterday) {
        groups.yesterday.items.push(section)
      } else {
        groups.previous.items.push(section)
      }
    })

    return Object.values(groups).filter((g) => g.items.length > 0)
  }, [filteredSections, view])

  // Calculate counts for each context
  const contextCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    sections.forEach((s) => {
      const type = s.contextType || 'general'
      counts[type] = (counts[type] || 0) + 1
      
      // If section has ask messages, it also counts towards 'ask' context
      if (s.askMessages && s.askMessages.length > 0 && type !== 'ask') {
        counts['ask'] = (counts['ask'] || 0) + 1
      }
    })
    return counts as Record<ContextType, number>
  }, [sections])

  return {
    view,
    groupedSections,
    contextCounts,
  }
}
