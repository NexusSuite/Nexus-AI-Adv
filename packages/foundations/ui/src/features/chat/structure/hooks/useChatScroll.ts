import { useState, useEffect, useCallback, RefObject } from 'react'

export function useChatScroll(
    viewportRef: RefObject<HTMLDivElement | null>,
    messages: any[]
) {
    const [showScrollButton, setShowScrollButton] = useState(false)
    const threshold = 300

    const handleScroll = useCallback(() => {
        if (!viewportRef.current) return
        const { scrollTop, scrollHeight, clientHeight } = viewportRef.current
        const isAtBottom = scrollHeight - scrollTop - clientHeight < threshold
        setShowScrollButton(!isAtBottom)
    }, [viewportRef])

    const scrollToBottom = useCallback((smooth = true) => {
        if (!viewportRef.current) return
        viewportRef.current.scrollTo({
            top: viewportRef.current.scrollHeight,
            behavior: smooth ? 'smooth' : 'auto'
        })
    }, [viewportRef])

    useEffect(() => {
        const viewport = viewportRef.current
        if (!viewport) return

        viewport.addEventListener('scroll', handleScroll)
        return () => viewport.removeEventListener('scroll', handleScroll)
    }, [viewportRef, handleScroll])

    useEffect(() => {
        scrollToBottom()
    }, [messages, scrollToBottom])

    return {
        showScrollButton,
        scrollToBottom
    }
}
