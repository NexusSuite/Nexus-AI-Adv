import { create } from 'zustand'

export type EditorMode = 'feedback' | 'code' | null;

interface CoreStore {
    activeMode: EditorMode;
    setActiveMode: (mode: EditorMode) => void;
}

export const useCoreStore = create<CoreStore>((set) => ({
    activeMode: null,
    setActiveMode: (mode) => set({ activeMode: mode }),
}));
