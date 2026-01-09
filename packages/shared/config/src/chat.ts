import { Icons } from '@nexus/icons'

export type ContextType = 'general' | 'development' | 'design' | 'research' | 'ask' | 'labs' | 'editor' | 'blueprints'

export interface ContextConfig {
  label: string
  description: string
  icon: any
  color: string
}

export const CONTEXT_CONFIG: Record<ContextType, ContextConfig> = {
  general: {
    label: 'General',
    description: 'Everyday conversations and tasks',
    icon: Icons.Layout,
    color: 'text-blue-500',
  },
  development: {
    label: 'Development',
    description: 'Coding, debugging, and architecture',
    icon: Icons.Code,
    color: 'text-emerald-500',
  },
  design: {
    label: 'Design',
    description: 'UI/UX, aesthetics, and visual feedback',
    icon: Icons.Palette,
    color: 'text-purple-500',
  },
  research: {
    label: 'Research',
    description: 'Deep dives, analysis, and data gathering',
    icon: Icons.Search,
    color: 'text-amber-500',
  },
  ask: {
    label: 'Ask',
    description: 'Direct AI interrogation',
    icon: Icons.Sparkles,
    color: 'text-amber-600',
  },
  labs: {
    label: 'Labs',
    description: 'Experimental features and tools',
    icon: Icons.Zap,
    color: 'text-blue-600',
  },
  editor: {
    label: 'Editor',
    description: 'Design and code editing',
    icon: Icons.Edit3,
    color: 'text-indigo-500',
  },
  blueprints: {
    label: 'Blueprints',
    description: 'Architectural templates and structures',
    icon: Icons.Layers,
    color: 'text-cyan-500',
  },
}

export const FILTER_OPTIONS = [
  { id: 'recent', label: 'Recent' },
  { id: 'starred', label: 'Starred' },
  { id: 'media', label: 'Media' },
]
