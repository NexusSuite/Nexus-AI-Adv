export interface Agent {
  id: string
  name: string
  avatar?: string
  color?: string
  gradient?: string
  status?: 'active' | 'loaded' | 'inactive'
}
