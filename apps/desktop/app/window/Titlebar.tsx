import { ReactNode } from 'react'
import { useWindowContext } from './WindowContext'

// The configuration for the window titlebar (data)
export interface TitlebarConfig {
  title: string
  icon?: string
  titleCentered?: boolean
}

// The props for the React Component
export interface TitlebarProps {
  children?: ReactNode
}

declare global {
  interface Window {
    electron: {
      ipcRenderer: {
        send: (channel: string, ...args: any[]) => void
        invoke: (channel: string, ...args: any[]) => Promise<any>
      }
    }
  }
}

export const Titlebar = ({ children }: TitlebarProps) => {
  const { titlebar } = useWindowContext()

  return (
    <div className="window-titlebar">
      <div className="window-titlebar-left">
        {titlebar.icon && (
          <div className="window-titlebar-icon pl-[12px]">
            <img src={titlebar.icon} alt="icon" />
          </div>
        )}
        <div className="window-titlebar-title">{titlebar.title}</div>
      </div>

      <div className="flex h-full items-center">
        {children}
        <TitlebarControls />
      </div>
    </div>
  )
}

const TitlebarControls = () => {
  const { window: wcontext } = useWindowContext()

  return (
    <div className="window-titlebar-controls flex items-center h-full pl-2">
      {/* Separator */}
      <div className="h-3 w-[1px] bg-sidebar-border mx-3" />

      <div className="flex items-center gap-2 pr-3">
        {wcontext?.minimizable && <TitlebarControlButton label="minimize" hoverClass="hover:bg-[#5CC4DB]" />}
        {wcontext?.maximizable && <TitlebarControlButton label="maximize" hoverClass="hover:bg-[#00BDFE]" />}
        <TitlebarControlButton label="close" hoverClass="hover:bg-[#57579A]" />
      </div>
    </div>
  )
}

const TitlebarControlButton = ({ label, hoverClass }: { label: string; hoverClass: string }) => {
  const handleAction = () => {
    // Check for Electron IPC
    if (typeof window !== 'undefined' && window.electron && window.electron.ipcRenderer) {
      window.electron.ipcRenderer.invoke(`window-${label}`)
    } else {
      console.log(`[Titlebar] Action prevented: ${label} (Electron not detected)`)
      // Visual feedback for dev/web mode
      alert(`Window Action Triggered: ${label}\n(This only closes the window in the native app, not the browser)`)
    }
  }

  return (
    <button
      aria-label={label}
      onClick={handleAction}
      className={`
        w-2.5 h-2.5 rounded-full flex items-center justify-center 
        transition-all duration-200 
        bg-zinc-400/40 dark:bg-white/20
        hover:scale-110
        ${hoverClass}
      `}
    />
  )
}
