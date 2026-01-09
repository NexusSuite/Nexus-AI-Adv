import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { Button } from '../../../../index'

interface ScrollToBottomButtonProps {
  visible: boolean
  onClick: () => void
}

export function ScrollToBottomButton({ visible, onClick }: ScrollToBottomButtonProps) {
  return (
    <div
      className={cn(
        'absolute bottom-8 right-8 z-[100] transition-all duration-500',
        visible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-50 pointer-events-none'
      )}
    >
      <Button
        size="icon"
        variant="secondary"
        className="w-9 h-9 rounded-full shadow-none border border-primary/10 bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer"
        onClick={onClick}
      >
        <Icons.ChevronDown className="h-5 w-5 text-primary" strokeWidth={2.5} />
      </Button>
    </div>
  )
}
