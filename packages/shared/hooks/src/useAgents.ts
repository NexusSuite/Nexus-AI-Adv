import { useState } from 'react'
import { AGENTS_DATA } from '@nexus/data'

export function useAgents() {
  const [selectedAgentIds, setSelectedAgentIds] = useState<string[]>(['nexus'])

  const toggleAgent = (id: string) => {
    setSelectedAgentIds(prev => {
        const isSelected = prev.includes(id)
        let newSelection = isSelected 
            ? prev.filter(aid => aid !== id)
            : [...prev, id]
        
        if (newSelection.length === 0) {
            newSelection = ['nexus']
        }
        
        return newSelection
    })
  }

  const resetAgents = () => {
    setSelectedAgentIds(['nexus'])
  }

  return {
    agents: AGENTS_DATA,
    selectedAgentIds,
    toggleAgent,
    resetAgents
  }
}
