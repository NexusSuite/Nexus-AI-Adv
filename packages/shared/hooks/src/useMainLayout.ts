import { useState, useCallback } from 'react'
import { PageType } from '@nexus/types'
import { useAppStore } from '@nexus/store'

interface UseMainLayoutProps {
  defaultActivePage?: PageType
  onPageChange?: (page: PageType) => void
}

export function useMainLayout({ onPageChange }: UseMainLayoutProps = {}) {
  const { activePage, setActivePage } = useAppStore()
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(true)
  const [isRightPanelExpanded, setIsRightPanelExpanded] = useState(false)

  const handleIconClick = useCallback((page: PageType) => {
    setActivePage(page)
    setIsSidebarOpen(true)
    onPageChange?.(page)
  }, [onPageChange, setActivePage])

  const handleSettingsClick = useCallback(() => {
    setActivePage('settings')
    setIsSidebarOpen(true)
    onPageChange?.('settings')
  }, [onPageChange, setActivePage])

  const handleCloseSidebar = useCallback(() => {
    setIsSidebarOpen(false)
  }, [])

  const handleToggleRightPanel = useCallback(() => {
    setIsRightPanelOpen(prev => !prev)
    if (isRightPanelExpanded) {
      setIsRightPanelExpanded(false)
    }
  }, [isRightPanelExpanded])

  const handleRightPanelExpand = useCallback(() => {
    setIsRightPanelExpanded(prev => !prev)
  }, [])

  return {
    activePage,
    isSidebarOpen,
    isRightPanelOpen,
    isRightPanelExpanded,
    handleIconClick,
    handleSettingsClick,
    handleCloseSidebar,
    handleToggleRightPanel,
    handleRightPanelExpand,
  }
}
