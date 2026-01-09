import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { Button } from '../../../../index'
import { ProEditor } from '../../input/components/ProEditor'
import { PlusButton } from '../../input/components/Toolbar'

interface MessageEditAreaProps {
  isFocusMode: boolean
  setIsFocusMode: (focus: boolean) => void
  editContent: string
  setEditContent: (content: string) => void
  handleSave: () => void
  handleCancel: () => void
  isMenuOpen: boolean
  setIsMenuOpen: (open: boolean) => void
  editorRef: any
}

export const MessageEditArea = ({
  isFocusMode,
  setIsFocusMode,
  editContent,
  setEditContent,
  handleSave,
  handleCancel,
  isMenuOpen,
  setIsMenuOpen,
  editorRef
}: MessageEditAreaProps) => {
  return (
    <div
      className={cn(
        isFocusMode ? 'fixed inset-0 z-[10000] bg-background/20 backdrop-blur-[4px] p-8 pb-12' : 'w-full'
      )}
      onClick={(e) => isFocusMode && e.stopPropagation()}
    >
      <div className={cn(
        'mx-auto w-full flex flex-col cursor-default min-h-0',
        isFocusMode ? 'max-w-5xl h-full' : 'w-full'
      )}>
        <div className={cn(
          'flex flex-col rounded-2xl border overflow-hidden relative',
          isFocusMode ? 'bg-card border-border/40 shadow-xl h-full min-h-[80px]' : 'border-none bg-transparent shadow-none min-h-0'
        )}>
          {isFocusMode && (
            <div className="flex items-center justify-between px-5 py-2.5 border-b border-border/40 bg-muted/5 shrink-0">
              <div className="flex items-center gap-2 text-muted-foreground/60">
                <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Icons.Dock size={14} className="text-primary" />
                </div>
                <span className="text-[11px] font-medium uppercase tracking-wider">
                  Focus Mode (Editing)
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

          <div className="flex-1 overflow-y-auto custom-scrollbar min-h-0">
            <ProEditor
              ref={editorRef}
              className={cn(
                'border-0 focus-within:ring-0 h-full bg-transparent text-foreground placeholder:translate-y-0',
                isFocusMode 
                  ? 'py-10 px-4 text-xl leading-relaxed' 
                  : '[&_.cm-content]:p-0 [&_.cm-line]:p-0 [&_.cm-editor]:text-[13px] text-[13px] leading-relaxed [&_.cm-scroller]:overflow-hidden'
              )}
              placeholder="Edit your message..."
              initialContent={editContent}
              onChange={setEditContent}
              onSend={handleSave}
              minHeight="0"
              maxHeight={isFocusMode ? 'none' : 'none'}
              isFocusMode={isFocusMode}
            />
          </div>

          {isFocusMode && (
            <div className="flex items-center justify-between shrink-0 border-t border-border/40 bg-muted/5 mt-auto p-3 pt-2">
              <div className="flex items-center gap-2">
                <PlusButton isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCancel}
                  className="h-8 px-3 text-xs font-bold uppercase tracking-widest hover:bg-destructive/10 hover:text-destructive !rounded-full transition-colors"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  size="sm"
                  className="h-8 px-4 text-xs font-bold uppercase tracking-widest bg-primary hover:bg-primary/90 text-primary-foreground !rounded-full shadow-sm transition-all active:scale-95"
                >
                  Save
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
