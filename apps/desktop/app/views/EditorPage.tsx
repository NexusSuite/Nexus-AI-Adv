import { useState, useMemo } from 'react'
import {
  MainLayout,
  IconButton,
  EditorExplorer,
  EditorWorkspace,
  EditorChat,
  UnifiedSearchBox
} from '@nexus/ui'
import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'


export type TabType = 'Activity' | 'Tasks' | 'Plan' | 'Walkthrough' | 'Processes' | 'Watcher'

export default function EditorPage() {
  const [activeTool, setActiveTool] = useState<TabType>('Tasks')
  const [searchQuery, setSearchQuery] = useState('')
  
  // State for tabs per tool
  const [toolTabs] = useState<Record<string, { id: string; label: string }[]>>({
    Tasks: [
      { id: 'tasks-main', label: 'All Tasks' },
      { id: 'tasks-pending', label: 'Pending Review' },
    ],
    Plan: [
      { id: 'plan-overview', label: 'Master Plan' },
      { id: 'plan-phase1', label: 'Phase 1: Foundation' },
    ],
    Walkthrough: [{ id: 'demo-report', label: 'Last Run Report' }],
  })

  const [activeTabPerTool, setActiveTabPerTool] = useState<Record<string, string>>({
    Tasks: 'tasks-main',
    Plan: 'plan-overview',
    Walkthrough: 'demo-report',
  })

  const currentTabs = useMemo(() => toolTabs[activeTool] || [], [activeTool, toolTabs])
  const currentActiveTabId = activeTabPerTool[activeTool]

  const handleTabClick = (tabId: string) => {
    setActiveTabPerTool((prev) => ({
      ...prev,
      [activeTool]: tabId,
    }))
  }

  const tools = [
    { id: 'Activity', icon: Icons.Activity, label: 'Activity' },
    { id: 'Tasks', icon: Icons.CheckSquare, label: 'Tasks' },
    { id: 'Plan', icon: Icons.Map, label: 'Plan' },
    { id: 'Walkthrough', icon: Icons.PlayCircle, label: 'Walkthrough' },
    { id: 'Processes', icon: Icons.Cpu, label: 'Processes' },
    { id: 'Watcher', icon: Icons.Eye, label: 'Watcher' },
  ]

  return (
    <MainLayout
        activePage="editor"
        leftPanelHeader={
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm text-foreground">Explorer</span>
          <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded-full text-muted-foreground font-medium">4</span>
        </div>
      }
      leftPanelToolbar={
        <UnifiedSearchBox 
          placeholder="Search files..." 
          className="flex-1"
          query={searchQuery}
          onSearch={setSearchQuery}
        />
      }
      leftPanelToolbarActions={
        <div className="flex items-center gap-1">
          <IconButton icon={Icons.Plus} label="New File" size="sm" rounded="md" />
        </div>
      }
      leftPanel={
        <EditorExplorer />
      }
      headerLeft={
        <div className="flex items-center gap-3 px-2 border-r border-border/40 mr-2 pr-4 h-6">
          <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
            {activeTool}
          </span>
        </div>
      }
      headerCenter={
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-[50vw]">
          {currentTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={cn(
                "px-3 py-1.5 text-xs rounded-md transition-all border whitespace-nowrap",
                currentActiveTabId === tab.id
                  ? "bg-background border-border text-foreground font-medium shadow-sm"
                  : "border-transparent text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
          {currentTabs.length === 0 && (
            <div className="px-3 py-1.5 text-xs bg-accent/30 text-accent-foreground rounded-md font-medium border border-border/20">
              {activeTool === 'Activity' && 'Live Feed'}
              {activeTool === 'Processes' && 'System Monitor'}
              {activeTool === 'Watcher' && 'File Events'}
            </div>
          )}
        </div>
      }
      headerRight={
        <div className="flex items-center gap-1 bg-muted/30 p-1 rounded-lg border border-border/40">
          {tools.map((tool) => (
            <IconButton
              key={tool.id}
              icon={tool.icon}
              label={tool.label}
              isActive={activeTool === tool.id}
              onClick={() => setActiveTool(tool.id as TabType)}
              size="sm"
              rounded="md"
              className={cn(
                "h-7 w-7",
                activeTool === tool.id && "bg-background shadow-sm"
              )}
            />
          ))}
        </div>
      }
      rightPanelHeader={
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm text-foreground">Nexus Chat</span>
        </div>
      }
      rightPanel={
        <EditorChat 
          messages={[]} 
          isThinking={false} 
          onSend={() => {}} 
        />
      }
    >
      <EditorWorkspace 
        activeTab={activeTool} 
        onToolSelect={(id) => setActiveTool(id as TabType)} 
        tools={tools} 
      />
    </MainLayout>
  )
}
