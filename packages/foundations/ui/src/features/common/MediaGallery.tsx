import { Icons } from '@nexus/icons'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '../../index'
import { cn } from '@nexus/lib'
import { Attachment } from '@nexus/types'

interface MediaGalleryProps {
  isOpen: boolean
  images: Attachment[]
  currentIndex: number
  onClose: () => void
  onIndexChange: (index: number) => void
  onAddToContext?: (attachment: Attachment) => void
}

export function MediaGallery({
  isOpen,
  images,
  currentIndex,
  onClose,
  onIndexChange,
  onAddToContext,
}: MediaGalleryProps) {
  if (!images || images.length === 0) return null

  const currentImage = images[currentIndex]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] bg-background/90 backdrop-blur-2xl flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-2xl h-full flex flex-col items-center justify-center gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Unified Container Header & Gallery Strip Share Max Width */}
            <div className="w-full flex items-center justify-between bg-background/60 backdrop-blur-xl px-5 py-3 rounded-[24px] border border-white/10 shadow-2xl z-10 mb-2">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                  {currentIndex + 1} / {images.length}
                </span>
                <span className="text-sm font-bold text-foreground/90 truncate max-w-[240px]">
                  {currentImage?.name}
                </span>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  className="h-10 px-4 gap-2 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/20 hover:border-primary/40 transition-all text-primary text-xs font-bold uppercase tracking-widest"
                  onClick={() => {
                    if (currentImage) onAddToContext?.(currentImage)
                  }}
                >
                  <Icons.MessageSquare size={14} />
                  Discuss
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/30 transition-all text-muted-foreground hover:text-primary"
                >
                  <Icons.Download size={18} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/30 transition-all group"
                  onClick={onClose}
                >
                  <Icons.X size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
                </Button>
              </div>
            </div>

            {/* Main Image View */}
            <div className="flex-1 w-full flex items-center justify-center min-h-0 relative group/view">
              <img
                src={images[currentIndex]?.preview}
                alt={images[currentIndex]?.name}
                className="max-w-full max-h-full object-contain rounded-3xl shadow-2xl border border-border/20 select-none pointer-events-none"
              />
            </div>

            {/* Bottom Gallery Strip */}
            <div
              className="w-full bg-background/60 backdrop-blur-xl p-3 rounded-[32px] border border-white/10 flex items-center gap-3 overflow-x-auto no-scrollbar shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => onIndexChange(i)}
                  className={cn(
                    'relative aspect-square w-16 shrink-0 rounded-2xl overflow-hidden border-2 transition-all active:scale-95',
                    currentIndex === i
                      ? 'border-primary shadow-xl shadow-primary/20 scale-110'
                      : 'border-white/5 opacity-40 hover:opacity-100'
                  )}
                >
                  <img src={img.preview} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
