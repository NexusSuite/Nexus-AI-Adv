import { PanelResizeHandle } from 'react-resizable-panels'
import { Icons } from '@nexus/icons'
import { Button } from '../../../index'
import { cn } from '@nexus/lib'
import { ProEditor } from './components/ProEditor'
import { Toolbar } from './components/Toolbar'
import { useChatInputArea } from './hooks/useChatInputArea'

interface ChatInputAreaProps {
  onSend: (text: string, attachments?: any[]) => void
  isThinking: boolean
  disabled?: boolean
  onFocusChange?: (isFocus: boolean) => void
  chatMode?: 'normal' | 'ask'
  contextItems?: any[]
  onRemoveContext?: (id: string) => void
  onClearAllContext?: () => void
}

export default function ChatInputArea({
  onSend,
  isThinking,
  disabled,
  onFocusChange,
  chatMode = 'normal',
}: ChatInputAreaProps) {
  const { isFocusMode, setIsFocusMode, content, setContent, isMenuOpen, setIsMenuOpen, editorRef, handleSend } =
    useChatInputArea({ onSend, disabled, isThinking, onFocusChange })

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 relative">
      <div
        onClick={() => isFocusMode && setIsFocusMode(false)}
        className={cn(
          isFocusMode
            ? 'fixed inset-0 z-[9999] bg-background/20 backdrop-blur-[4px] p-8 pb-12'
            : 'flex-1 flex flex-col p-4 pt-1 h-full'
        )}
      >
        <div
          onClick={(e) => isFocusMode && e.stopPropagation()}
          className={cn(
            'mx-auto w-full flex-1 flex flex-col cursor-default min-h-0',
            isFocusMode ? 'max-w-5xl' : 'max-w-3xl'
          )}
        >
          <div
            className={cn(
              'flex-1 flex flex-col rounded-2xl border overflow-hidden relative min-h-[80px]',
              isFocusMode
                ? 'bg-card border-border/40 shadow-xl'
                : 'border-input bg-card/60 backdrop-blur-sm shadow-sm',
              !isFocusMode &&
                (chatMode === 'ask'
                  ? 'focus-within:border-amber-500 focus-within:ring-[3px] focus-within:ring-amber-500/10'
                  : 'focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/10'),

              disabled && 'opacity-50 pointer-events-none'
          )}
        >
          {isFocusMode && (
            <div className="flex items-center justify-between px-5 py-2.5 border-b border-border/40 bg-muted/5 shrink-0">
              <div className="flex items-center gap-2 text-muted-foreground/60">
                <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Icons.Dock size={14} className="text-primary" />
                </div>
                <span className="text-[11px] font-medium uppercase tracking-wider">
                  Focus Mode
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsFocusMode(false)}
                className="h-7 w-7 hover:bg-destructive/10 hover:text-destructive transition-colors !rounded-full"
              >
                <Icons.X size={14} />
              </Button>
            </div>
          )}

          {!isFocusMode && (
              <PanelResizeHandle className="h-3 flex items-center justify-center cursor-row-resize pt-2 group shrink-0 relative z-50">
                <div
                  className={cn(
                    'w-12 h-1 rounded-full bg-muted-foreground/10 transition-all',
                    chatMode === 'ask' ? 'group-hover:bg-amber-500/30' : 'group-hover:bg-primary/30'
                  )}
                />
              </PanelResizeHandle>
            )}

            <div className="flex-1 flex flex-col relative min-h-0">
              <div className="flex-1 overflow-y-auto custom-scrollbar min-h-[25px]">
                <ProEditor
                  ref={editorRef}
                  className={cn(
                    'border-0 focus-within:ring-0 h-full bg-transparent text-foreground placeholder:translate-y-0',
                    isFocusMode ? 'py-10 px-4 text-xl leading-relaxed' : 'p-1 text-sm'
                  )}
                  placeholder={
                    isFocusMode ? "Clear your mind... What's on your soul?" : 'How can Nexus help you today?'
                  }
                  initialContent={content}
                  onChange={setContent}
                  onSend={handleSend}
                  maxHeight="none"
                  isFocusMode={isFocusMode}
                  theme={chatMode}
                />
              </div>
            </div>

            <Toolbar
              isMenuOpen={isMenuOpen}
              setIsMenuOpen={setIsMenuOpen}
              onSend={handleSend}
              content={content}
              disabled={disabled}
              isThinking={isThinking}
              chatMode={chatMode}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
