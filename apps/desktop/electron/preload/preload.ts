import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import { conveyor } from '@/conveyor/api'

const feedbackAPI = {
  save: (feedback: any[]) => ipcRenderer.invoke('save-comments', feedback),
  load: () => ipcRenderer.invoke('load-comments'),
  openInCode: (data: { filePath: string, line?: number, column?: number }) => ipcRenderer.invoke('open-in-code', data),
  applyTailwindChange: (data: { filePath: string, line: number, newClasses: string }) => ipcRenderer.invoke('apply-tailwind-change', data),
  onChanged: (callback: () => void) => {
    const listener = () => callback()
    ipcRenderer.on('feedback-changed', listener)
    return () => ipcRenderer.removeListener('feedback-changed', listener)
  }
}

// Expose standard APIs
try {
  contextBridge.exposeInMainWorld('electron', electronAPI)
  contextBridge.exposeInMainWorld('conveyor', conveyor)
  contextBridge.exposeInMainWorld('feedbackAPI', feedbackAPI)
} catch {
  // Fallback for non-isolated contexts
  (window as any).electron = electronAPI;
  (window as any).conveyor = conveyor;
  (window as any).feedbackAPI = feedbackAPI;
}
