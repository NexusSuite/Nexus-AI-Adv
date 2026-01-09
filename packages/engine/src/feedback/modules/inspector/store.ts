import { create } from 'zustand'

interface CodeExplorerState {
    isPicking: boolean;
    hoveredElement: HTMLElement | null;

    setPicking: (active: boolean) => void;
    setHovered: (el: HTMLElement | null) => void;
    reset: () => void;
}

export const useCodeExplorerStore = create<CodeExplorerState>((set) => ({
    isPicking: true,
    hoveredElement: null,

    setPicking: (active) => set({ isPicking: active }),
    setHovered: (el) => set({ hoveredElement: el }),
    reset: () => set({ isPicking: true, hoveredElement: null })
}));
