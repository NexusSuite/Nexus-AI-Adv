import { AGENTS_DATA } from '@nexus/data'

export function getAgentConfig(id: string) {
  return AGENTS_DATA.find(agent => agent.id === id) || AGENTS_DATA[0]
}
