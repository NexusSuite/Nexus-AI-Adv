import { Icons } from '@nexus/icons'

export interface MenuItem {
  id: string
  label: string
  icon: any
}

export const CHAT_MENU_ITEMS: MenuItem[] = [
  { id: 'attachment', label: 'Attachment', icon: Icons.File },
  { id: 'mentions', label: 'Mentions', icon: Icons.Hash },
  { id: 'workflows', label: 'Workflows', icon: Icons.Globe },
]
