declare module 'react-force-graph' {
  import { FC } from 'react'

  export interface ForceGraphProps {
    graphData: {
      nodes: any[]
      links: any[]
    }
    nodeLabel?: string | ((node: any) => string)
    nodeColor?: string | ((node: any) => string)
    nodeVal?: number | ((node: any) => number)
    linkColor?: string | ((link: any) => string)
    linkWidth?: number | ((link: any) => number)
    onNodeClick?: (node: any, event: MouseEvent) => void
    width?: number
    height?: number
    backgroundColor?: string
    showNavInfo?: boolean
    nodeRelSize?: number
    nodeCanvasObject?: (node: any, ctx: CanvasRenderingContext2D, globalScale: number) => void
    cooldownTicks?: number
    onEngineStop?: () => void
  }

  export const ForceGraph2D: FC<ForceGraphProps>
  export const ForceGraph3D: FC<ForceGraphProps>
  export const ForceGraphVR: FC<ForceGraphProps>
  export const ForceGraphAR: FC<ForceGraphProps>
}
