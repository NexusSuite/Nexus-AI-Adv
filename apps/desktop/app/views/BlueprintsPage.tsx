import { useState } from 'react'
import {
  MainLayout,
  BlueprintsExplorer,
  BlueprintsMain,
  EditorChat,
  UnifiedSearchBox,
  IconButton
} from '@nexus/ui'
import { MOCK_BLUEPRINTS } from '@nexus/data'
import { Icons } from '@nexus/icons'

export default function BlueprintsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const selectedBlueprint = MOCK_BLUEPRINTS.find((b) => b.id === selectedId) || null

  return (
    <MainLayout
      activePage="blueprints"
      leftPanelHeader={
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm text-foreground">Blueprints</span>
          <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded-full text-muted-foreground font-medium">
            {MOCK_BLUEPRINTS.length}
          </span>
        </div>
      }
      leftPanelToolbar={
        <UnifiedSearchBox
          placeholder="Search blueprints..."
          query={searchQuery}
          onSearch={setSearchQuery}
          className="flex-1"
        />
      }
      leftPanelToolbarActions={
        <div className="flex items-center gap-1">
          <IconButton icon={Icons.Plus} label="New Blueprint" size="sm" rounded="md" />
        </div>
      }
      leftPanel={
        <BlueprintsExplorer
          blueprints={MOCK_BLUEPRINTS}
          selectedId={selectedId}
          onSelect={setSelectedId}
          searchQuery={searchQuery}
        />
      }
      rightPanel={
        <EditorChat 
          messages={[]} 
          isThinking={false} 
          onSend={() => {}} 
        />
      }
    >
      <BlueprintsMain blueprint={selectedBlueprint} />
    </MainLayout>
  )
}
