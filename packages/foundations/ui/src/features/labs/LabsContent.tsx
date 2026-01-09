import { LabsSection } from '@nexus/types'
import { TrainingView } from './views/TrainingView'
import { ToolsView } from './views/ToolsView'
import { ReasoningView } from './views/ReasoningView'
import { MemoryView } from './views/MemoryView'
import { SimulationView } from './views/SimulationView'
import { InspectionView } from './views/InspectionView'

interface LabsContentProps {
  activeSection: LabsSection
}

export function LabsContent({ activeSection }: LabsContentProps) {
  switch (activeSection) {
    case 'training':
      return <TrainingView />
    case 'tools':
      return <ToolsView />
    case 'reasoning':
      return <ReasoningView />
    case 'memory':
      return <MemoryView />
    case 'simulation':
      return <SimulationView />
    case 'inspection':
      return <InspectionView />
    default:
      return null
  }
}
