import { useState, useCallback } from 'react'

export function useChatSections() {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null)

  const handleSectionClick = useCallback((id: string) => {
    setActiveSectionId(id)
  }, [])

  return {
    activeSectionId,
    handleSectionClick,
  }
}
