import { useState, useCallback } from 'react'
import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { ActionButton } from './ActionButton'
import { PlusButton } from '../../input/components/Toolbar'
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '../../../../index'

interface MessageActionsProps {
  id: string
  isUser: boolean
  isEditing: boolean
  isFocusMode: boolean
  isMenuOpen: boolean
  setIsMenuOpen: (open: boolean) => void
  isFirstInGroup?: boolean
  onReply?: (id: string) => void
  onAskNexus?: (text: string) => void
  isAskMode?: boolean
  content?: string
  onEdit?: () => void
  onDelete?: (id: string) => void
  handleCopy: (e?: React.MouseEvent) => void
  handleSave: () => void
  handleCancel: () => void
  displayTime: string
  status?: 'sending' | 'sent' | 'delivered' | 'read'
}

interface DropdownItemProps {
  icon: any
  label: string
  onClick?: () => void
  variant?: 'default' | 'destructive'
  className?: string
}

const dropdownItemBase = 'flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] rounded-md'

const DropdownItem = ({ icon: Icon, label, onClick, variant = 'default', className }: DropdownItemProps) => {
  const variantClass =
    variant === 'destructive'
      ? 'hover:bg-destructive/10 text-destructive'
      : 'hover:bg-muted/60 text-muted-foreground/80'

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(dropdownItemBase, variantClass, className)}
    >
      <Icon size={13} className="shrink-0" />
      <span className="truncate">{label}</span>
    </button>
  )
}

export const MessageActions = ({
  id,
  isUser,
  isEditing,
  isFocusMode,
  isMenuOpen,
  setIsMenuOpen,
   isFirstInGroup = true,
  onReply,
  isAskMode = false,
  onEdit,
  onDelete,
  handleCopy,
  handleSave,
  handleCancel,
  displayTime,
  status
}: MessageActionsProps) => {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

  const handleMenuOpenChange = useCallback(
    (open: boolean) => {
      setIsMenuOpen(open)
      if (!open) setIsConfirmingDelete(false)
    },
    [setIsMenuOpen]
  )

  const handleDeleteClick = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation()
    setIsConfirmingDelete(true)
  }, [])

  const handleConfirmDelete = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation()
    onDelete?.(id)
    setIsConfirmingDelete(false)
  }, [id, onDelete])

  const handleCancelDelete = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation()
    setIsConfirmingDelete(false)
  }, [])

  if (isEditing && isFocusMode) return null

  if (!isFirstInGroup && !isEditing) {
    return (
      <div
        className={cn(
          'absolute top-1/2 -translate-y-1/2 z-20',
          isUser ? '-left-10' : '-right-10'
        )}
      >
        <DropdownMenu open={isMenuOpen} onOpenChange={handleMenuOpenChange}>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              onClick={(e) => e.stopPropagation()}
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-full border border-border/40 bg-background/90 backdrop-blur-xl shadow-sm hover:bg-muted/70 transition-colors',
                isUser ? 'text-primary' : 'text-muted-foreground/70'
              )}
            >
              <Icons.MoreHorizontal size={14} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="z-150 w-48 p-1.5 rounded-xl shadow-xl border-border/50"
            align="center"
            side="bottom"
            sideOffset={4}
            avoidCollisions={false}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-0.5">
              <DropdownItem
                icon={Icons.Copy}
                label="Copy"
                onClick={() => {
                  handleCopy()
                  setIsMenuOpen(false)
                }}
                className={isUser ? 'text-primary/80' : undefined}
              />

              {!isAskMode && (
                <DropdownItem
                  icon={Icons.Reply}
                  label="Reply"
                  onClick={() => {
                    onReply?.(id)
                    setIsMenuOpen(false)
                  }}
                />
              )}

              {isUser ? (
                <>
                  {!isAskMode && (
                    <DropdownItem
                      icon={Icons.Edit2}
                      label="Edit"
                      onClick={() => {
                        onEdit?.()
                        setIsMenuOpen(false)
                      }}
                    />
                  )}

                  {isConfirmingDelete ? (
                    <>
                      <DropdownItem
                        icon={Icons.X}
                        label="Cancel"
                        onClick={() => {
                          setIsConfirmingDelete(false)
                          setIsMenuOpen(false)
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          onDelete?.(id)
                          setIsConfirmingDelete(false)
                          setIsMenuOpen(false)
                        }}
                        className="flex items-center gap-1.5 px-2 py-1 text-[11px] rounded-md bg-destructive/90 text-destructive-foreground hover:bg-destructive"
                      >
                        <Icons.Trash2 size={13} className="shrink-0" />
                        <span className="truncate">Delete</span>
                      </button>
                    </>
                  ) : (
                    <DropdownItem
                      icon={Icons.Trash2}
                      label="Delete"
                      onClick={() => {
                        setIsConfirmingDelete(true)
                      }}
                      variant="destructive"
                    />
                  )}
                </>
              ) : (
                <>
                  <DropdownItem icon={Icons.ThumbsUp} label="Like" />
                  <DropdownItem icon={Icons.ThumbsDown} label="Dislike" />
                  <DropdownItem icon={Icons.RefreshCw} label="Regenerate" />
                </>
              )}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    )
  }

  const getStatusIcon = () => {
    switch (status) {
      case 'sending':
        return <Icons.Clock size={10} className="animate-pulse" />
      case 'sent':
        return <Icons.Check size={10} />
      case 'delivered':
        return (
          <div className="flex -space-x-1">
            <Icons.Check size={10} />
            <Icons.Check size={10} />
          </div>
        )
      case 'read':
        return (
          <div className="flex -space-x-1 text-primary">
            <Icons.Check size={10} />
            <Icons.Check size={10} />
          </div>
        )
      default:
        return <Icons.Check size={10} />
    }
  }

  return (
    <div
      className={cn(
        'flex items-center justify-between gap-4 mt-0.5 border-t pt-1.5',
        isUser ? 'flex-row border-primary/5' : 'flex-row border-foreground/5'
      )}
    >
      <div className={cn('flex items-center gap-0.5', isUser ? '-ml-1' : '-ml-1')}>
        {isEditing ? (
          <PlusButton isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        ) : (
          <>
            <ActionButton
              icon={Icons.Copy}
              label="Copy"
              onClick={handleCopy}
              className={cn('hover:bg-primary/10', isUser ? 'text-primary/60' : 'text-muted-foreground/60')}
            />

            {!isAskMode && (
              <ActionButton
                icon={Icons.Reply}
                label="Reply"
                onClick={() => onReply?.(id)}
                className={cn('hover:bg-primary/10', isUser ? 'text-primary/60' : 'text-muted-foreground/60')}
              />
            )}

            {isUser ? (
              <>
                {!isAskMode && (
                  <ActionButton
                    icon={Icons.Edit2}
                    label="Edit"
                    onClick={onEdit}
                    className="text-primary/60 hover:bg-primary/10"
                  />
                )}

                {isConfirmingDelete ? (
                  <div className="flex items-center gap-1.5 animate-in fade-in slide-in-from-left-2 duration-200">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCancelDelete}
                      className="h-6 px-2 text-[9px] font-bold uppercase tracking-widest hover:bg-muted/10 !rounded-full transition-colors"
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={handleConfirmDelete}
                      className="h-6 px-2.5 text-[9px] font-bold uppercase tracking-widest bg-destructive/80 hover:bg-destructive text-white !rounded-full shadow-sm transition-all active:scale-95"
                    >
                      Delete
                    </Button>
                  </div>
                ) : (
                  <ActionButton
                    icon={Icons.Trash2}
                    label="Delete"
                    variant="destructive"
                    onClick={handleDeleteClick}
                    className="text-primary/60 hover:bg-primary/10"
                  />
                )}
              </>
            ) : (
              <>
                <ActionButton
                  icon={Icons.ThumbsUp}
                  label="Like"
                  className="text-muted-foreground/60 hover:bg-primary/10"
                />

                <ActionButton
                  icon={Icons.ThumbsDown}
                  label="Dislike"
                  className="text-muted-foreground/60 hover:bg-primary/10"
                />

                <ActionButton
                  icon={Icons.RefreshCw}
                  label="Regenerate"
                  className="text-muted-foreground/60 hover:bg-primary/10"
                />
              </>
            )}
          </>
        )}
      </div>

      <div className={cn('flex items-center gap-2 select-none', isUser ? 'pl-0.5' : 'pr-0.5')}>
        {isEditing ? (
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCancel}
              className="h-7 px-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-destructive/10 hover:text-destructive !rounded-full transition-colors"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              size="sm"
              className="h-7 px-3.5 text-[10px] font-bold uppercase tracking-widest bg-primary hover:bg-primary/90 text-primary-foreground !rounded-full shadow-sm transition-all active:scale-95"
            >
              Save
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 pointer-events-none">
            <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-tighter tabular-nums whitespace-nowrap">
              {displayTime}
            </span>
            {isUser && <div className="text-foreground/30">{getStatusIcon()}</div>}
          </div>
        )}
      </div>
    </div>
  )
}
