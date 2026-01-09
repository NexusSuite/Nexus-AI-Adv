import { create } from 'zustand'
import { PageType } from '@nexus/types'

interface AppStore {
  activePage: PageType
  setActivePage: (page: PageType) => void
}

export const useAppStore = create<AppStore>((set) => ({
  activePage: 'chat',
  setActivePage: (page) => set({ activePage: page }),
}))
