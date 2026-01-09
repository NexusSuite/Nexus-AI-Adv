import { useEffect } from 'react'
import { useAppStore } from '@nexus/store'
import { 
  ChatPage, 
  EditorPage, 
  BlueprintsPage, 
  LabsPage, 
  MemoryPage, 
  SettingsPage 
} from './views'
import { DesignFeedbackSystem } from '@nexus/engine'
import './styles/app.css'

export default function App() {
  const { activePage } = useAppStore()

  useEffect(() => {
      const themeQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const updateTheme = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }

    updateTheme(themeQuery)
    themeQuery.addEventListener('change', updateTheme)
    return () => themeQuery.removeEventListener('change', updateTheme)
  }, [])

  const renderPage = () => {
    switch (activePage) {
      case 'chat':
        return <ChatPage />
      case 'editor':
        return <EditorPage />
      case 'blueprints':
        return <BlueprintsPage />
      case 'labs':
        return <LabsPage />
      case 'memory':
        return <MemoryPage />
      case 'settings':
        return <SettingsPage />
      default:
        return <ChatPage />
    }
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-background text-foreground">
      {renderPage()}
      <DesignFeedbackSystem />
    </div>
  )
}
