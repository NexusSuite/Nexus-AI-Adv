import { useState, useRef, useEffect, useCallback } from 'react'
import { ProEditorRef } from '../types'

interface UseChatInputAreaProps {
    onSend: (text: string, attachments?: any[]) => void
    disabled?: boolean
    isThinking: boolean
    onFocusChange?: (isFocus: boolean) => void
}

export function useChatInputArea({ onSend, disabled, isThinking, onFocusChange }: UseChatInputAreaProps) {
    const [isFocusMode, setIsFocusMode] = useState(false)
    const [content, setContent] = useState('')
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const editorRef = useRef<ProEditorRef>(null)

    useEffect(() => {
        onFocusChange?.(isFocusMode)
    }, [isFocusMode, onFocusChange])

    useEffect(() => {
        const handleToggle = () => setIsFocusMode(prev => !prev)
        const handleFocus = () => editorRef.current?.focus()
        window.addEventListener('toggle-focus-mode', handleToggle)
        window.addEventListener('focus-chat-input', handleFocus)

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === ' ' && document.activeElement === document.body) {
                e.preventDefault()
                editorRef.current?.focus()
            }
            if (e.ctrlKey && e.key === '0') {
                e.preventDefault()
                handleToggle()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => {
            window.removeEventListener('toggle-focus-mode', handleToggle)
            window.removeEventListener('focus-chat-input', handleFocus)
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isFocusMode])

    const handleSend = useCallback((text?: string) => {
        const textToSend = text || content
        if (!textToSend.trim() || disabled) return
        onSend(textToSend, [])
        setContent('')
        if (isFocusMode) setIsFocusMode(false)
    }, [disabled, isThinking, isFocusMode, onSend, content])

    return {
        isFocusMode,
        setIsFocusMode,
        content,
        setContent,
        isMenuOpen,
        setIsMenuOpen,
        editorRef,
        handleSend
    }
}
