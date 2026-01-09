import { createContext, useContext, useEffect, useState } from 'react'
import { Titlebar, TitlebarConfig } from './Titlebar'
import type { ChannelReturn } from '@/lib/conveyor/schemas'
import { useConveyor } from '@nexus/hooks'
import { Icons } from '@nexus/icons'
import { Button } from '@nexus/ui'

type WindowInitProps = ChannelReturn<'window-init'>

interface WindowContextProps {
  titlebar: TitlebarConfig
  readonly window: WindowInitProps | undefined
  theme: 'dark' | 'light' | 'system'
  toggleTheme: () => void
}

const WindowContext = createContext<WindowContextProps | undefined>(undefined)

export const WindowContextProvider = ({
  children,
  titlebar = {
    title: 'Nexus Brain',
    icon: 'appIcon.png',
    titleCentered: false,
  },
}: {
  children: React.ReactNode
  titlebar?: TitlebarConfig
}) => {
  const [initProps, setInitProps] = useState<WindowInitProps>()
  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('system')
  const { windowInit } = useConveyor('window')

  const toggleTheme = () => {
    setTheme((prev) => {
      if (prev === 'system') return 'light'
      if (prev === 'light') return 'dark'
      return 'system'
    })
  }

  useEffect(() => {
    windowInit().then(setInitProps)
    const parent = document.querySelector('.window-content')?.parentElement
    parent?.classList.add('window-frame')
  }, [windowInit])

  useEffect(() => {
    const applyTheme = () => {
      if (theme === 'system') {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        document.documentElement.classList.toggle('dark', systemPrefersDark)
        document.documentElement.classList.toggle('light', !systemPrefersDark)
      } else {
        document.documentElement.classList.toggle('dark', theme === 'dark')
        document.documentElement.classList.toggle('light', theme === 'light')
      }
    }

    applyTheme()

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const handleChange = () => applyTheme()
      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    }
  }, [theme])

  return (
    <WindowContext.Provider value={{ titlebar, window: initProps, theme, toggleTheme }}>
      <Titlebar>
        <div className="flex items-center h-full mr-1" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-sidebar-accent"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Icons.Sun size={14} /> : <Icons.Moon size={14} />}
          </Button>
        </div>
      </Titlebar>
      <div className={`window-content ${theme === 'dark' ? 'dark' : ''}`}>{children}</div>
    </WindowContext.Provider>
  )
}

export const useWindowContext = () => {
  const context = useContext(WindowContext)
  if (!context) {
    throw new Error('useWindowContext must be used within a WindowContextProvider')
  }
  return context
}
