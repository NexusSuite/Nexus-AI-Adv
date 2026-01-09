import { useState } from 'react'
import {
  MainLayout,
  LabsSidebar,
  LabsContent,
  EditorChat
} from '@nexus/ui'
import { LabsSection } from '@nexus/types'

export default function LabsPage() {
  const [activeSection, setActiveSection] = useState<LabsSection>('training')

  return (
    <MainLayout
      activePage="labs"
      leftPanelHeader={
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm text-foreground">Nexus Labs</span>
        </div>
      }
      leftPanel={
        <LabsSidebar 
          activeSection={activeSection} 
          onSelect={setActiveSection} 
          onClose={() => {}} 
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
      <LabsContent activeSection={activeSection} />
    </MainLayout>
  )
}
