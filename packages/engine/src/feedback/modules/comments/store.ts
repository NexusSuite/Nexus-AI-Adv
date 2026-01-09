import { create } from 'zustand'

interface FeedbackState {
    isPicking: boolean;
    selectedElement: HTMLElement | null;
    hoveredElement: HTMLElement | null;
    isPanelOpen: boolean;

    setPicking: (active: boolean) => void;
    setSelected: (el: HTMLElement | null) => void;
    setHovered: (el: HTMLElement | null) => void;
    setPanelOpen: (open: boolean) => void;
    reset: () => void;
}

export const useFeedbackStore = create<FeedbackState>((set) => ({
    isPicking: false,
    selectedElement: null,
    hoveredElement: null,
    isPanelOpen: false,

    setPicking: (active) => set({ isPicking: active, selectedElement: active ? null : undefined }),
    setSelected: (el) => set({ selectedElement: el, isPicking: el ? false : undefined }),
    setHovered: (el) => set({ hoveredElement: el }),
    setPanelOpen: (open) => set({ isPanelOpen: open }),
    reset: () => set({
        isPicking: false,
        selectedElement: null,
        hoveredElement: null,
        isPanelOpen: false
    })
}));
