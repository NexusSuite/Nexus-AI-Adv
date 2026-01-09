import { Icons } from '@nexus/icons'
import { PageType } from '@nexus/types'

export interface NavItem {
  id: PageType
  icon: any
  label: string
}

export const navItems: NavItem[] = [
  { id: 'chat' as PageType, icon: Icons.MessageSquare, label: 'Chat' },
  { id: 'editor' as PageType, icon: Icons.Code2, label: 'Editor' },
  { id: 'blueprints' as PageType, icon: Icons.BookOpen, label: 'Blueprints' },
  { id: 'memory' as PageType, icon: Icons.Database, label: 'Memory' },
  { id: 'labs' as PageType, icon: Icons.FlaskConical, label: 'Labs' },
]

export const RIGHT_PANEL_TABS = [
  { id: 'Activity', label: 'Activity', icon: Icons.Brain },
]
