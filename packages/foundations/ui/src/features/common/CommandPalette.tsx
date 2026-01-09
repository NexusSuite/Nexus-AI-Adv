import { useState, useEffect, useMemo } from 'react'
import { Icons } from '@nexus/icons'
import { Dialog, DialogContent } from '../../index'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@nexus/lib'

interface CommandAction {
  id: string
  label: string
  icon: any
  category: string
  shortcut?: string
  perform: () => void
}

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  actions: CommandAction[]
}

export function CommandPalette({ open, onOpenChange, actions }: CommandPaletteProps) {
  const [search, setSearch] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const filteredActions = useMemo(() => {
    if (!search) return actions
    return actions.filter(
      (action) =>
        action.label.toLowerCase().includes(search.toLowerCase()) ||
        action.category.toLowerCase().includes(search.toLowerCase())
    )
  }, [search, actions])

  useEffect(() => {
    setSelectedIndex(0)
  }, [search])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % filteredActions.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + filteredActions.length) % filteredActions.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (filteredActions[selectedIndex]) {
        filteredActions[selectedIndex].perform()
        onOpenChange(false)
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-0 overflow-hidden border-none bg-background/80 backdrop-blur-3xl shadow-2xl rounded-2xl">
        <div className="flex flex-col h-[450px]" onKeyDown={handleKeyDown}>
          <div className="flex items-center gap-3 px-4 py-4 border-b border-border/10">
            <Icons.Search className="w-5 h-5 text-muted-foreground" />
            <input
              autoFocus
              placeholder="Type a command or search..."
              className="flex-1 bg-transparent border-none outline-none text-base placeholder:text-muted-foreground/50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="px-1.5 py-0.5 rounded border border-border/10 bg-muted/50 text-[10px] font-bold text-muted-foreground uppercase">
              ESC
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
            <AnimatePresence mode="popLayout">
              {filteredActions.length > 0 ? (
                <div className="space-y-1">
                  {filteredActions.map((action, index) => (
                    <motion.button
                      key={action.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group text-left',
                        index === selectedIndex
                          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                          : 'hover:bg-muted'
                      )}
                      onClick={() => {
                        action.perform()
                        onOpenChange(false)
                      }}
                      onMouseEnter={() => setSelectedIndex(index)}
                    >
                      <div
                        className={cn(
                          'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                          index === selectedIndex ? 'bg-white/20' : 'bg-muted'
                        )}
                      >
                        <action.icon size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{action.label}</div>
                        <div
                          className={cn(
                            'text-[10px] uppercase tracking-widest',
                            index === selectedIndex ? 'text-primary-foreground/60' : 'text-muted-foreground/60'
                          )}
                        >
                          {action.category}
                        </div>
                      </div>
                      {action.shortcut && (
                        <div
                          className={cn(
                            'px-1.5 py-0.5 rounded border text-[10px] font-bold uppercase',
                            index === selectedIndex
                              ? 'border-white/20 bg-white/10'
                              : 'border-border/10 bg-muted/50 text-muted-foreground'
                          )}
                        >
                          {action.shortcut}
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground py-10">
                  <Icons.Command size={40} className="mb-4 opacity-10" />
                  <p className="text-sm">No commands found for "{search}"</p>
                </div>
              )}
            </AnimatePresence>
          </div>

          <div className="px-4 py-3 border-t border-border/10 bg-muted/5 flex items-center justify-between text-[10px] font-bold text-muted-foreground/40 uppercase tracking-tighter">
            <div className="flex gap-4">
              <span className="flex items-center gap-1">
                <Icons.Zap size={10} /> Select
              </span>
              <span className="flex items-center gap-1">
                <Icons.Zap size={10} /> Navigate
              </span>
            </div>
            <div>Nexus AI Palette</div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
