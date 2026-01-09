import { Icons } from '@nexus/icons'
import { ScrollArea, Badge, Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '../../index'
import { Message } from '@nexus/types'
import { useInsights } from '@nexus/hooks'

interface InsightsProps {
  messages?: Message[]
}

export function Insights({ messages = [] }: InsightsProps) {
  const { media, links, code } = useInsights(messages)

  const totalCount = media.length + links.length + code.length

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* Header Info */}
      <div className="flex items-center justify-between px-1">
        <div className="space-y-0.5">
          <h3 className="text-xs font-bold text-foreground flex items-center gap-1.5">
            <Icons.Sparkles size={12} className="text-amber-500" />
            Resource Gallery
          </h3>
          <p className="text-[10px] text-muted-foreground">Extracted assets from conversation</p>
        </div>
        <Badge variant="secondary" className="text-[9px] h-4 bg-primary/10 text-primary border-none">
          {totalCount} Items
        </Badge>
      </div>

      <ScrollArea className="flex-1 -mx-3 px-3">
        <Accordion type="multiple" defaultValue={['media', 'links', 'code']} className="space-y-2 pb-4">
          {/* Media Section */}
          {media.length > 0 && (
            <AccordionItem value="media" className="border-none">
              <AccordionTrigger className="hover:no-underline py-2 px-1">
                <div className="flex items-center justify-between w-full pr-4">
                  <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                    <Icons.Image size={12} /> Media
                  </h4>
                  <span className="text-[9px] text-muted-foreground/60">{media.length}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-3 gap-2 pt-2">
                  {media.map((item) => (
                    <div 
                      key={item.id} 
                      className="aspect-square rounded-lg bg-muted/30 border border-border/50 overflow-hidden group cursor-pointer hover:border-primary/50 transition-all relative"
                    >
                      {item.preview ? (
                        <img 
                          src={item.preview} 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-1 text-center gap-0.5">
                          <Icons.FileText size={14} className="text-muted-foreground" />
                          <span className="text-[8px] font-medium truncate w-full px-1">{item.name}</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Icons.Maximize2 size={12} className="text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Links Section */}
          {links.length > 0 && (
            <AccordionItem value="links" className="border-none">
              <AccordionTrigger className="hover:no-underline py-2 px-1">
                <div className="flex items-center justify-between w-full pr-4">
                  <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                    <Icons.Link size={12} /> Links
                  </h4>
                  <span className="text-[9px] text-muted-foreground/60">{links.length}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-1 pt-2">
                  {links.map((link) => (
                    <a
                      key={link.id}
                      href={link.payload}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-1.5 rounded-lg bg-muted/20 border border-border/40 hover:bg-muted/40 hover:border-primary/30 transition-all group"
                    >
                      <div className="h-6 w-6 rounded bg-background border border-border/50 flex items-center justify-center shrink-0 group-hover:text-primary transition-colors">
                        <Icons.ExternalLink size={10} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold truncate text-foreground">{link.name}</p>
                        <p className="text-[8px] text-muted-foreground truncate opacity-60">{link.payload}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Code Section */}
          {code.length > 0 && (
            <AccordionItem value="code" className="border-none">
              <AccordionTrigger className="hover:no-underline py-2 px-1">
                <div className="flex items-center justify-between w-full pr-4">
                  <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                    <Icons.Code size={12} /> Code Snippets
                  </h4>
                  <span className="text-[9px] text-muted-foreground/60">{code.length}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-1 pt-2">
                  {code.map((block) => (
                    <div
                      key={block.id}
                      className="p-2 rounded-lg bg-[#0d0d0d] border border-white/5 space-y-1.5 group cursor-pointer hover:border-primary/40 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-[7px] h-3.5 border-white/10 text-white/40 uppercase tracking-tighter px-1">
                          {block.data?.language || 'text'}
                        </Badge>
                        <Icons.ChevronRight size={8} className="text-white/20 group-hover:text-primary transition-colors" />
                      </div>
                      <p className="text-[9px] text-white/60 font-mono line-clamp-2 leading-tight">
                        {block.data?.code || block.data?.content}
                      </p>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>

        {/* Empty State */}
        {totalCount === 0 && (
          <div className="h-40 flex flex-col items-center justify-center text-center space-y-2 opacity-40">
            <Icons.Inbox size={24} className="text-muted-foreground" />
            <div className="space-y-0.5">
              <p className="text-[11px] font-bold">No resources found</p>
              <p className="text-[9px]">Shared media, links, and code will appear here</p>
            </div>
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
