import { useState, useEffect, memo } from 'react'
import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'
import { Block } from '@nexus/engine'
import { Attachment } from '@nexus/types'
import { CategoryCard } from './CategoryCard'
import { Popover, PopoverContent, PopoverTrigger } from '../../../../index'
import { useAttachmentGroups } from '../hooks/useAttachmentGroups'

interface AttachmentDockProps {
  attachments?: Attachment[]
  blocks?: Block[]
  onAttachmentClick?: (item: Attachment | Block, allImages?: (Attachment | Block)[]) => void
  onRemoveItem?: (id: string) => void
  isUser?: boolean
  className?: string
  isEditing?: boolean
  isLast?: boolean
}

const EMPTY_ARRAY: any[] = []

export const AttachmentDock = memo(({
  attachments = EMPTY_ARRAY,
  blocks = EMPTY_ARRAY,
  onAttachmentClick,
  onRemoveItem,
  isUser,
  className,
  isEditing = false,
  isLast = false,
}: AttachmentDockProps) => {
  const [isDockOpen, setIsDockOpen] = useState(isLast)
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)
  const { categories, totalCount } = useAttachmentGroups(attachments, blocks)

  // Auto-open dock when it becomes the last message
  useEffect(() => {
    if (isLast) {
      setIsDockOpen(true)
    }
  }, [isLast])

  if (totalCount === 0) return null

  return (
    <div className={cn(
      'flex items-center gap-2 pt-1 relative', 
      isUser ? 'flex-row-reverse' : 'flex-row', 
      className
    )}>
      {/* Toggle Header - Vertical on side */}
      <button
        onClick={() => setIsDockOpen(!isDockOpen)}
        className={cn(
          "flex items-center gap-1.5 group/dock h-10 px-2 rounded-xl border border-border/10 bg-primary/[0.03] hover:bg-primary/5 transition-all shrink-0 z-10",
          isUser ? "flex-row-reverse" : "flex-row",
          isDockOpen && "bg-primary/5 border-primary/20"
        )}
      >
        <Icons.Paperclip size={12} className={cn("text-primary/60 transition-transform", isDockOpen ? "rotate-[-45deg]" : "rotate-[135deg]")} />
        <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/40 group-hover/dock:text-primary transition-colors">
          {totalCount}
        </span>
        <Icons.ChevronRight size={11} className={cn("text-muted-foreground/30 transition-transform", isDockOpen ? (isUser ? "rotate-0" : "rotate-180") : (isUser ? "rotate-180" : "rotate-0"))} />
      </button>

      {isDockOpen && (
        <div
          className={cn(
            'flex flex-row gap-2 items-center z-20',
            isUser ? 'flex-row-reverse' : 'flex-row'
          )}
        >
          {categories.map(([key, group]: [string, any]) => (
            <Popover 
              key={key} 
              open={expandedCategory === key} 
              onOpenChange={(open) => setExpandedCategory(open ? key : null)}
            >
              <PopoverTrigger asChild>
                <div className="outline-none">
                  <CategoryCard
                    label={group.label}
                    itemsCount={group.items.length}
                    icon={group.icon}
                    color={group.color}
                    isActive={expandedCategory === key}
                    onClick={() => setExpandedCategory(expandedCategory === key ? null : key)}
                  />
                </div>
              </PopoverTrigger>
              <PopoverContent 
                side="top" 
                align={isUser ? "end" : "start"}
                className="w-80 p-0 bg-card/95 backdrop-blur-md border-border/40 shadow-2xl rounded-2xl overflow-hidden"
              >
                {/* Header */}
                <div className="px-4 py-3 border-b border-border/10 bg-primary/[0.02] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-6 h-6 rounded-lg flex items-center justify-center bg-primary/10", group.color)}>
                      <group.icon size={12} strokeWidth={2.5} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-foreground/70">{group.label}</span>
                  </div>
                  <span className="text-[10px] font-bold text-muted-foreground/40">{group.items.length} items</span>
                </div>

                <div className={cn(
                  "p-2.5",
                  key === 'media' ? "grid grid-cols-3 gap-2" : "flex flex-col gap-1.5"
                )}>
                  {group.items.map((item: any) => {
                    const isBlock = 'displayMode' in item
                    const type = item.type
                    const data = isBlock ? item.data : item.payload || item
                    const name = isBlock ? data?.name || data?.url || 'File' : item.name || 'File'
                    const preview = isBlock ? data?.preview : item.preview
                    
                    return (
                      <div key={item.id} className="group/item relative">
                        {key === 'media' ? (
                          <div
                            onClick={() => {
                              const allImages = [
                                ...attachments.filter(a => a.type === 'image'),
                                ...blocks.filter(b => b.type === 'image')
                              ]
                              onAttachmentClick?.(item, allImages)
                            }}
                            className="aspect-square rounded-xl overflow-hidden border border-border/10 bg-muted/10 hover:border-primary/30 hover:scale-[1.02] transition-all cursor-pointer relative group/media"
                          >
                            <img src={preview || data?.url} alt={name} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/media:opacity-100 transition-opacity flex items-center justify-center">
                              <Icons.Maximize2 size={14} className="text-white" />
                            </div>
                          </div>
                        ) : (
                          <div
                            onClick={() => {
                              onAttachmentClick?.(item)
                            }}
                            className={cn(
                              "flex items-center gap-3 p-2.5 rounded-xl border border-border/10 bg-muted/5 hover:bg-primary/5 hover:border-primary/20 transition-all cursor-pointer group/file",
                              "flex-row text-left" // Fixed to normal left-to-right
                            )}
                          >
                            <div className={cn(
                              "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                              type === 'image' ? "bg-blue-500/10 text-blue-500" : 
                              type === 'file' ? "bg-emerald-500/10 text-emerald-500" :
                              "bg-primary/10 text-primary"
                            )}>
                              <AttachmentIcon type={type} />
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="text-[11px] font-bold truncate text-foreground/90 group-hover/file:text-primary transition-colors">
                                {name}
                              </div>
                              <div className="text-[9px] text-muted-foreground uppercase font-bold tracking-tight flex items-center gap-2">
                                {type} {data?.size && <span className="opacity-50">• {formatSize(data.size)}</span>}
                              </div>
                            </div>

                            <Icons.ExternalLink size={12} className="text-muted-foreground/20 group-hover/file:text-primary transition-colors shrink-0" />
                          </div>
                        )}

                        {isEditing && onRemoveItem && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              onRemoveItem(item.id)
                            }}
                            className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-center shadow-lg z-20"
                          >
                            <Icons.X size={10} />
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      )}
    </div>
  )
})

function AttachmentIcon({ type }: { type: string }) {
  switch (type) {
    case 'image': return <Icons.Image size={14} />
    case 'file': return <Icons.FileText size={14} />
    case 'link': return <Icons.Link size={14} />
    case 'code': return <Icons.Code size={14} />
    case 'pasted': return <Icons.Clipboard size={14} />
    case 'reply': return <Icons.Reply size={14} />
    case 'ask': return <Icons.Brain size={14} />
    default: return <Icons.File size={14} />
  }
}

function formatSize(bytes?: number) {
  if (!bytes) return ''
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}

AttachmentDock.displayName = 'AttachmentDock'
