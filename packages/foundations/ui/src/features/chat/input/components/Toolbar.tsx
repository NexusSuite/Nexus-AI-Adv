import { Icons } from '@nexus/icons'
import { Button, Popover, PopoverContent, PopoverTrigger } from '../../../../index'
import { cn } from '@nexus/lib'
import { CHAT_MENU_ITEMS } from '@nexus/config'
import { useState } from 'react'

interface ToolbarProps {
  isMenuOpen: boolean
  setIsMenuOpen: (open: boolean) => void
  onSend: () => void
  content: string
  disabled?: boolean
  isThinking?: boolean
  chatMode?: 'normal' | 'ask'
}

const MODELS = [
  { id: 'auto', name: 'Auto' },
  { id: 'gemini-2.0-flash-exp', name: 'Gemini' },
  { id: 'gpt-4', name: 'GPT-4' },
  { id: 'claude-3', name: 'Claude' },
]

export function PlusButton({ isMenuOpen, setIsMenuOpen }: { isMenuOpen: boolean, setIsMenuOpen: (open: boolean) => void }) {
  return (
    <Popover open={isMenuOpen} onOpenChange={setIsMenuOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 !rounded-full hover:bg-primary/10 hover:text-primary transition-colors"
        >
          <Icons.Plus size={18} />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-48 p-1.5 rounded-xl shadow-xl border-border/50"
        align="start"
        side="top"
        sideOffset={8}
      >
        <div className="space-y-1">
          {CHAT_MENU_ITEMS.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className="w-full justify-start gap-2.5 h-8 text-xs rounded-lg hover:bg-muted/50"
              onClick={() => setIsMenuOpen(false)}
            >
              <item.icon size={15} className="text-muted-foreground" />
              {item.label}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function Toolbar({
  isMenuOpen,
  setIsMenuOpen,
  onSend,
  content,
  disabled,
  isThinking,
  chatMode = 'normal',
}: ToolbarProps) {
  const [selectedModel, setSelectedModel] = useState('auto')
  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false)
  const [isRecording, setIsRecording] = useState(false)

  const currentModel = MODELS.find((m) => m.id === selectedModel) || MODELS[0]

  return (
    <div className="flex items-center justify-between shrink-0 border-t border-border/40 bg-muted/5 mt-auto p-3 pt-2">
      <div className="flex items-center gap-2">
        <PlusButton isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

        <Popover open={isModelMenuOpen} onOpenChange={setIsModelMenuOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-3 text-xs font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors !rounded-full gap-1.5"
            >
              <Icons.Sparkles size={14} className="opacity-60" />
              {currentModel.name}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-48 p-1.5 rounded-xl shadow-xl border-border/50"
            align="start"
            side="top"
            sideOffset={8}
          >
            <div className="space-y-1">
              {MODELS.map((model) => {
                const isSelected = selectedModel === model.id
                return (
                  <Button
                    key={model.id}
                    variant="ghost"
                    className={cn(
                      'w-full justify-start gap-2.5 h-8 text-xs rounded-lg transition-colors hover:bg-muted/50',
                      isSelected && 'bg-blue-500/10 hover:bg-blue-500/15 text-blue-700 dark:text-blue-300 font-medium'
                    )}
                    onClick={() => {
                      setSelectedModel(model.id)
                      setIsModelMenuOpen(false)
                    }}
                  >
                    <Icons.Sparkles
                      size={15}
                      className={cn(isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-muted-foreground')}
                    />

                    {model.name}
                  </Button>
                )
              })}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex items-center gap-2">
        {isThinking && (
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary/5 animate-in fade-in zoom-in duration-300">
            <div className="flex gap-1">
              <span className="w-1 h-1 rounded-full bg-primary/40 animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1 h-1 rounded-full bg-primary/40 animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1 h-1 rounded-full bg-primary/40 animate-bounce"></span>
            </div>
            <span className="text-[10px] font-bold text-primary/60 uppercase tracking-tighter">Nexus Processing</span>
          </div>
        )}

        {isRecording && (
          <div className="flex items-center gap-0.5 h-6 px-3 bg-red-500/10 rounded-full animate-in fade-in slide-in-from-right-2 duration-300 border border-red-500/20 shadow-[0_0_15px_-3px_rgba(239,68,68,0.2)]">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="w-0.5 bg-red-500/60 rounded-full animate-[recording-bar_1.2s_ease-in-out_infinite]"
                style={{
                  height: `${30 + Math.random() * 70}%`,
                  animationDelay: `${i * 0.15}s`,
                  minHeight: '4px',
                }}
              />
            ))}
          </div>
        )}

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsRecording(!isRecording)}
          className={cn(
            'h-8 w-8 !rounded-full transition-all duration-300',
            isRecording
              ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20'
              : 'text-muted-foreground hover:bg-primary/10 hover:text-primary'
          )}
        >
          <Icons.Mic size={18} className={cn(isRecording && 'animate-pulse')} />
        </Button>

        <Button
          onClick={onSend}
          disabled={disabled || !content.trim()}
          size="icon"
          className={cn(
            'h-8 w-8 !rounded-full transition-all duration-300 shadow-sm',
            chatMode === 'ask'
              ? 'bg-amber-500 hover:bg-amber-600 text-white'
              : 'bg-primary hover:bg-primary/90 text-primary-foreground',
            content.trim() ? 'scale-100 opacity-100' : 'scale-90 opacity-50'
          )}
        >
          <Icons.ArrowUp size={18} strokeWidth={2.5} />
        </Button>
      </div>
    </div>
  )
}
