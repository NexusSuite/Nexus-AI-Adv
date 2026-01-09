import { Agent } from '@nexus/types'

export const AGENTS_DATA: Agent[] = [
    { id: 'nexus', name: 'Nexus', color: 'bg-primary/20 text-primary', gradient: 'from-primary to-primary/60', status: 'active' },
    { id: 'architect', name: 'Architect', color: 'bg-blue-500/20 text-blue-600', gradient: 'from-blue-500 to-blue-600', status: 'loaded' },
    { id: 'coder', name: 'Coder', color: 'bg-green-500/20 text-green-600', gradient: 'from-emerald-500 to-emerald-600', status: 'inactive' },
    { id: 'reviewer', name: 'Reviewer', color: 'bg-purple-500/20 text-purple-600', gradient: 'from-purple-500 to-purple-600', status: 'active' },
    { id: 'designer', name: 'Designer', color: 'bg-pink-500/20 text-pink-600', gradient: 'from-pink-500 to-pink-600', status: 'loaded' },
]
