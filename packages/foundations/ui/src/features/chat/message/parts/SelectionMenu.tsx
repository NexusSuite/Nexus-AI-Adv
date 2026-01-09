import { motion, AnimatePresence } from 'framer-motion'
import { Icons } from '@nexus/icons'
import { Button } from '../../../../index'

interface SelectionMenuProps {
  isVisible: boolean
  pos: { x: number; y: number }
  onAsk: () => void
}

export function SelectionMenu({ isVisible, pos, onAsk }: SelectionMenuProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="selection-menu"
          initial={{ opacity: 0, scale: 0.95, x: '-50%', y: '-80%' }}
          animate={{ opacity: 1, scale: 1, x: '-50%', y: 'calc(-100% - 24px)' }}
          exit={{ opacity: 0, scale: 0.95, x: '-50%', y: '-80%' }}
          style={{
            position: 'fixed',
            top: pos.y,
            left: pos.x,
            zIndex: 1000,
            pointerEvents: 'none',
          }}
        >
          <div className="pointer-events-auto">
            <Button
              size="sm"
              variant="secondary"
              className="bg-primary text-primary-foreground shadow-2xl !rounded-full h-10 px-6 font-bold text-[11px] flex items-center gap-2 border-2 border-background active:scale-95 hover:bg-primary/90 transition-all uppercase tracking-wider"
              onClick={(e) => {
                e.stopPropagation()
                onAsk()
              }}
            >
              <Icons.Sparkles size={12} fill="currentColor" /> ASK
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
