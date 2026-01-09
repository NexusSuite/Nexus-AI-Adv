import { Experiment, SimulationRun } from '@nexus/types'

export const MOCK_EXPERIMENTS: Experiment[] = [
  { id: 'exp-1', name: 'Reasoning Tree Optimization', status: 'running', type: 'training', createdAt: new Date() },
  { id: 'exp-2', name: 'New MCP: GitHub Integration', status: 'completed', type: 'tools', createdAt: new Date(Date.now() - 86400000) },
  { id: 'exp-3', name: 'Memory Compression Test', status: 'paused', type: 'memory', createdAt: new Date(Date.now() - 172800000) },
]

export const MOCK_SIMULATIONS: SimulationRun[] = [
  { id: 'sim-1', name: 'Refactor Auth System', scenario: 'User requests auth refactor', steps: 12, successRate: 92, status: 'completed' },
  { id: 'sim-2', name: 'Debug API Latency', scenario: 'High latency alerts in logs', steps: 5, successRate: 45, status: 'active' },
]
