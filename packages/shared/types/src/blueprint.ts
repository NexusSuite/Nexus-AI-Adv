export type BlueprintType = 'ui' | 'backend' | 'fullstack' | 'library' | 'tool'

export interface BlueprintTech {
  name: string
  icon?: string // URL or icon name
  category: 'language' | 'framework' | 'library' | 'database' | 'tool'
}

export interface BlueprintStructureItem {
  name: string
  type: 'file' | 'folder'
  children?: BlueprintStructureItem[]
  description?: string
}

export interface BlueprintPattern {
  id: string
  name: string
  description: string
  category: 'architecture' | 'design' | 'component' | 'workflow'
  codeSnippet?: string
}

export interface Blueprint {
  id: string
  name: string
  description: string
  source: 'local' | 'github'
  url?: string // GitHub URL or local path
  type: BlueprintType
  techStack: BlueprintTech[]
  structure: BlueprintStructureItem[]
  patterns: BlueprintPattern[]
  entryPoints: string[]
  isFavorite?: boolean
  tags: string[]
  createdAt: Date
  updatedAt: Date
}
