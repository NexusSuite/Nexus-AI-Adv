import { Blueprint, BlueprintPattern } from '@nexus/types'
import { ScrollArea, Badge, Button, Separator } from '../../index'
import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'

interface BlueprintsMainProps {
  blueprint: Blueprint | null
}

export function BlueprintsMain({ blueprint }: BlueprintsMainProps) {
  if (!blueprint) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-4">
        <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
          <Icons.Layers className="w-8 h-8 opacity-50" />
        </div>
        <p>Select a blueprint to explore patterns and architecture.</p>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-8 py-6 border-b border-border/40">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight">{blueprint.name}</h1>
            <div className="flex items-center gap-3 text-muted-foreground text-sm">
              <Badge variant="secondary" className="uppercase text-[10px] tracking-wider font-semibold">
                {blueprint.type}
              </Badge>
              <span className="flex items-center gap-1.5">
                {blueprint.source === 'github' ? <Icons.Github size={14} /> : <Icons.HardDrive size={14} />}
                {blueprint.source === 'github' ? 'GitHub Repository' : 'Local Project'}
              </span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span>Last updated {blueprint.updatedAt.toLocaleDateString()}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Icons.Share2 size={14} />
              Share
            </Button>
            {blueprint.url && (
              <Button size="sm" className="gap-2" onClick={() => window.open(blueprint.url, '_blank')}>
                <Icons.ExternalLink size={14} />
                Open Source
              </Button>
            )}
          </div>
        </div>

        <p className="mt-4 text-muted-foreground max-w-3xl leading-relaxed">{blueprint.description}</p>

        <div className="flex gap-2 mt-4">
          {blueprint.tags.map((tag) => (
            <span key={tag} className="text-xs text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-5xl mx-auto px-8 py-8 space-y-10">
          {/* AI Insight Section (Simulated) */}
          <section className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 border border-purple-500/10 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3 text-purple-500 font-medium">
              <Icons.Sparkles size={16} />
              <span>AI Insight</span>
            </div>
            <p className="text-sm text-foreground/80 leading-relaxed">
              This project uses a <strong>{blueprint.type}</strong> architecture. It demonstrates patterns like{' '}
              {blueprint.patterns.map((p) => p.name).join(', ')}. The structure is modular, separating concerns between
              {blueprint.structure
                .map((s) => s.name)
                .slice(0, 2)
                .join(' and ')}
              .
            </p>
            <div className="mt-4 flex gap-3">
              <Button size="sm" variant="secondary" className="bg-background/50 hover:bg-background text-xs h-8">
                Explain Architecture
              </Button>
              <Button size="sm" variant="secondary" className="bg-background/50 hover:bg-background text-xs h-8">
                Extract Reusable Components
              </Button>
            </div>
          </section>

          {/* Tech Stack */}
          <section>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Icons.Code2 size={18} className="text-muted-foreground" />
              Technology Stack
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {blueprint.techStack.map((tech) => (
                <div key={tech.name} className="flex items-center gap-3 p-3 rounded-lg border bg-card/50">
                  <div className="w-8 h-8 rounded bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                    {tech.name.substring(0, 2)}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{tech.name}</div>
                    <div className="text-[10px] text-muted-foreground capitalize">{tech.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Separator />

          {/* Patterns */}
          <section>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Icons.Box size={18} className="text-muted-foreground" />
              Key Patterns & Decisions
            </h2>
            <div className="space-y-4">
              {blueprint.patterns.map((pattern) => (
                <div
                  key={pattern.id}
                  className="group relative border rounded-lg p-5 hover:bg-accent/20 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium flex items-center gap-2">
                      {pattern.name}
                      <Badge variant="outline" className="text-[10px] font-normal text-muted-foreground">
                        {pattern.category}
                      </Badge>
                    </h3>
                    <Button size="icon" variant="ghost" className="h-6 w-6 opacity-0 group-hover:opacity-100">
                      <Icons.Copy size={12} />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{pattern.description}</p>
                  {pattern.codeSnippet && (
                    <pre className="mt-3 p-3 bg-muted rounded-md text-xs overflow-x-auto text-muted-foreground">
                      {pattern.codeSnippet}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </section>

          <Separator />

          {/* Project Structure (Simplified Preview) */}
          <section>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Icons.Layers size={18} className="text-muted-foreground" />
              Project Structure
            </h2>
            <div className="border rounded-lg bg-card/50 p-4 font-mono text-sm max-w-xl">
              {blueprint.structure.map((item) => (
                <StructureItem key={item.name} item={item} />
              ))}
            </div>
          </section>
        </div>
      </ScrollArea>
    </div>
  )
}

function StructureItem({ item, level = 0 }: { item: any; level?: number }) {
  return (
    <div>
      <div className="flex items-center gap-2 py-1" style={{ paddingLeft: `${level * 16}px` }}>
        <div className={cn('text-muted-foreground', item.type === 'folder' && 'text-blue-400')}>
          {item.type === 'folder' ? <Icons.Layers size={14} /> : <Icons.Code2 size={14} />}
        </div>
        <span>{item.name}</span>
      </div>
      {item.children?.map((child: any) => <StructureItem key={child.name} item={child} level={level + 1} />)}
    </div>
  )
}
