import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare } from 'lucide-react'
import { FeedbackEntry } from '../types'
import { cn } from '@nexus/lib'
import { findElementByFingerprint } from '../utils'

interface FeedbackMarkerProps {
  feedback: FeedbackEntry[]
  isVisible: boolean
}

export function FeedbackMarker({ feedback, isVisible }: FeedbackMarkerProps) {
  const [markers, setMarkers] = useState<(FeedbackEntry & { top: number; left: number })[]>([])

  useEffect(() => {
    if (!isVisible) {
      setMarkers([])
      return
    }

    const updateMarkers = () => {
      const currentPath = window.location.pathname
      const newMarkers = feedback
        .filter((f) => f.status === 'open' && f.pathname === currentPath)
        .map((f) => {
          try {
            const el = f.fingerprint
              ? findElementByFingerprint(f.fingerprint)
              : ((f.oid
                  ? document.querySelector(`[data-oid="${f.oid}"]`)
                  : document.querySelector(f.selector.replace(/\//g, '\\/').replace(/:/g, '\\:'))) as HTMLElement)
            if (el) {
              const rect = el.getBoundingClientRect()
              return {
                ...f,
                top: rect.top,
                left: rect.left + rect.width,
              }
            }
          } catch (e) {
            return null
          }
          return null
        })
        .filter((m): m is FeedbackEntry & { top: number; left: number } => m !== null)

      setMarkers(newMarkers)
    }

    updateMarkers()

    window.addEventListener('resize', updateMarkers)
    window.addEventListener('scroll', updateMarkers, true)

    const observer = new ResizeObserver(updateMarkers)
    observer.observe(document.body)

    const interval = setInterval(updateMarkers, 1000)

    return () => {
      window.removeEventListener('resize', updateMarkers)
      window.removeEventListener('scroll', updateMarkers, true)
      observer.disconnect()
      clearInterval(interval)
    }
  }, [feedback, isVisible])

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999]">
      <AnimatePresence>
        {isVisible &&
          markers.map((m) => (
            <motion.div
              key={m.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className={cn(
                'absolute z-[9999] flex items-center justify-center w-5 h-5 rounded-full shadow-sm border border-white -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer',
                m.type === 'component' ? 'bg-purple-600' : 'bg-amber-500'
              )}
              style={{ top: m.top, left: m.left }}
              whileHover={{ scale: 1.1, zIndex: 10000 }}
              onClick={() => {
                const el = m.fingerprint
                  ? findElementByFingerprint(m.fingerprint)
                  : m.oid
                    ? document.querySelector(`[data-oid="${m.oid}"]`)
                    : document.querySelector(m.selector.replace(/\//g, '\\/').replace(/:/g, '\\:'))
                el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
              }}
            >
              <MessageSquare size={8} fill="white" className="text-white" />
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  )
}
