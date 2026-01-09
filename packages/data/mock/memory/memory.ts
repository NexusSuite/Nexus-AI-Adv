export interface MemoryNode {
  id: string
  name: string
  category: 'core' | 'memory' | 'context' | 'decision' | 'learning'
  val: number
}

export interface MemoryLink {
  source: string
  target: string
  strength?: number
}

export interface MemoryGraphData {
  nodes: MemoryNode[]
  links: MemoryLink[]
}

export const MEMORY_GRAPH_DATA: MemoryGraphData = {
  nodes: [
    { id: 'nexus-core', name: 'Nexus Core', category: 'core', val: 30 },
    
    { id: 'mem-1', name: 'User Preferences', category: 'memory', val: 15 },
    { id: 'mem-2', name: 'Project Context', category: 'memory', val: 18 },
    { id: 'mem-3', name: 'Session History', category: 'memory', val: 12 },
    
    { id: 'ctx-1', name: 'Current Task', category: 'context', val: 10 },
    { id: 'ctx-2', name: 'Active File', category: 'context', val: 8 },
    { id: 'ctx-3', name: 'Editor State', category: 'context', val: 6 },
    
    { id: 'dec-1', name: 'Code Style', category: 'decision', val: 8 },
    { id: 'dec-2', name: 'Architecture', category: 'decision', val: 10 },
    { id: 'dec-3', name: 'Naming Conv.', category: 'decision', val: 7 },
    
    { id: 'lrn-1', name: 'Error Patterns', category: 'learning', val: 12 },
    { id: 'lrn-2', name: 'Best Practices', category: 'learning', val: 14 },
    { id: 'lrn-3', name: 'User Feedback', category: 'learning', val: 9 },
  ],
  links: [
    { source: 'nexus-core', target: 'mem-1', strength: 0.9 },
    { source: 'nexus-core', target: 'mem-2', strength: 0.95 },
    { source: 'nexus-core', target: 'mem-3', strength: 0.8 },
    
    { source: 'mem-1', target: 'dec-1', strength: 0.7 },
    { source: 'mem-1', target: 'dec-3', strength: 0.6 },
    { source: 'mem-2', target: 'ctx-1', strength: 0.85 },
    { source: 'mem-2', target: 'ctx-2', strength: 0.75 },
    { source: 'mem-3', target: 'ctx-3', strength: 0.5 },
    
    { source: 'ctx-1', target: 'dec-2', strength: 0.6 },
    { source: 'ctx-2', target: 'lrn-1', strength: 0.55 },
    
    { source: 'dec-1', target: 'lrn-2', strength: 0.4 },
    { source: 'dec-2', target: 'lrn-2', strength: 0.5 },
    { source: 'dec-3', target: 'lrn-3', strength: 0.45 },
    
    { source: 'lrn-1', target: 'nexus-core', strength: 0.7 },
    { source: 'lrn-2', target: 'nexus-core', strength: 0.8 },
    { source: 'lrn-3', target: 'mem-1', strength: 0.6 },
    
    { source: 'mem-1', target: 'mem-2', strength: 0.3 },
    { source: 'ctx-1', target: 'ctx-2', strength: 0.4 },
    { source: 'lrn-1', target: 'lrn-2', strength: 0.35 },
  ],
}

export const CATEGORY_COLORS: Record<MemoryNode['category'], string> = {
  core: '#3b82f6',
  memory: '#a855f7',
  context: '#10b981',
  decision: '#f59e0b',
  learning: '#ec4899',
}
