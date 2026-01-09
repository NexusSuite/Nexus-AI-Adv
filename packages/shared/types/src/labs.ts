export type LabsSection = 'training' | 'tools' | 'reasoning' | 'memory' | 'simulation' | 'inspection'

export interface Experiment {
  id: string
  name: string
  status: 'running' | 'completed' | 'failed' | 'paused'
  type: LabsSection
  createdAt: Date
}

export interface SimulationRun {
  id: string
  name: string
  scenario: string
  steps: number
  successRate: number
  status: 'active' | 'completed'
}
