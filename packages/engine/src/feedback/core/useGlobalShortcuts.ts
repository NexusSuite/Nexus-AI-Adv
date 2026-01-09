import { useEffect } from 'react'
import { useCoreStore } from './store'
import { useFeedbackStore } from '../modules/comments/store'
import { useCodeExplorerStore } from '../modules/inspector/store'

export function useGlobalShortcuts() {
    const { activeMode, setActiveMode } = useCoreStore()
    const feedback = useFeedbackStore()
    const code = useCodeExplorerStore()

    useEffect(() => {
        const handleKeys = (e: KeyboardEvent) => {
            const isInput = (e.target as HTMLElement).tagName === 'INPUT' ||
                (e.target as HTMLElement).tagName === 'TEXTAREA' ||
                (e.target as HTMLElement).isContentEditable;

            if (isInput && !e.altKey && !e.ctrlKey && !e.metaKey) return;

            if (e.altKey && e.code === 'KeyC') {
                e.preventDefault()
                if (activeMode !== 'feedback') {
                    setActiveMode('feedback')
                    feedback.setPicking(true)
                } else {
                    feedback.setPicking(!feedback.isPicking)
                }
            }
            if (e.altKey && e.code === 'KeyX') {
                e.preventDefault()
                const next = activeMode === 'code' ? null : 'code'
                setActiveMode(next)
                if (next === 'code') {
                    code.reset()
                    code.setPicking(true)
                }
            }

            if (e.key === 'Escape') {
                if (activeMode === 'feedback' && feedback.selectedElement) {
                    feedback.setSelected(null)
                    feedback.setPicking(true)
                } else {
                    setActiveMode(null)
                }
            }
        }

        window.addEventListener('keydown', handleKeys)
        return () => window.removeEventListener('keydown', handleKeys)
    }, [activeMode, setActiveMode, feedback, code])
}
