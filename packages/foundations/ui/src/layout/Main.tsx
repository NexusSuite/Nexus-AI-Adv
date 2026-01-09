import { ReactNode } from 'react'
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels'
import { TooltipProvider } from '../index'
import { cn } from '@nexus/lib'
import { PageType } from '@nexus/types'
import { Sidebar } from './Sidebar'
import { MainContent } from './MainContent'
import { RightPanel } from './RightPanel'
import { LeftPanel } from './LeftPanel'
import IconRail from './IconRail'
import { useMainLayout } from '@nexus/hooks'

interface MainLayoutProps {
  activePage?: PageType
  onPageChange?: (page: PageType) => void
  leftPanel?: ReactNode
  leftPanelHeader?: ReactNode
  leftPanelToolbar?: ReactNode
  leftPanelToolbarActions?: ReactNode
  children?: ReactNode
  rightPanel?: ReactNode
  headerLeft?: ReactNode
  headerCenter?: ReactNode
  headerRight?: ReactNode
  rightPanelHeader?: ReactNode
}

function ResizeHandle() {
  return (
    <PanelResizeHandle className="w-[6px] flex items-center justify-center bg-transparent z-50 focus:outline-none outline-none group shrink-0">
      <div className="w-[4px] h-12 rounded-full bg-border/80 group-hover:bg-primary/50 transition-colors" />
    </PanelResizeHandle>
  )
}

export function MainLayout({
  activePage,
  onPageChange,
  leftPanel,
  leftPanelHeader,
  leftPanelToolbar,
  leftPanelToolbarActions,
  children,
  rightPanel,
  headerLeft,
  headerCenter,
  headerRight,
  rightPanelHeader,
}: MainLayoutProps) {
  const {
    activePage: currentActivePage,
    isSidebarOpen,
    isRightPanelOpen,
    isRightPanelExpanded,
    handleIconClick,
    handleSettingsClick,
    handleCloseSidebar,
    handleToggleRightPanel,
    handleRightPanelExpand,
  } = useMainLayout({ defaultActivePage: activePage, onPageChange })


  const sidebarElement = (
    <Sidebar
      iconRail={
        <IconRail activePage={currentActivePage} onIconClick={handleIconClick} onSettingsClick={handleSettingsClick} />
      }
      panel={
        isSidebarOpen ? (
          <LeftPanel
            onClose={handleCloseSidebar}
            headerLeft={leftPanelHeader}
            toolbarLeft={leftPanelToolbar}
            toolbarRight={leftPanelToolbarActions}
          >
            {leftPanel}
          </LeftPanel>
        ) : null
      }
    />
  )

  const contentAndRightPanels = (
    <>
      {!isRightPanelExpanded && (
        <Panel
          order={2}
          minSize={30}
          className={cn(
            'flex flex-col bg-background border border-border/40 overflow-hidden',
            'rounded-2xl',
            !isSidebarOpen && 'rounded-l-none border-l-0'
          )}
        >
          <MainContent
            onToggleRightPanel={handleToggleRightPanel}
            isRightPanelOpen={isRightPanelOpen}
            headerLeft={headerLeft}
            headerCenter={headerCenter}
            headerRight={headerRight}
          >
            {children}
          </MainContent>
        </Panel>
      )}

      {isRightPanelOpen && (
        <>
          {!isRightPanelExpanded && <ResizeHandle />}
          <Panel
            order={3}
            defaultSize={25}
            minSize={20}
            maxSize={isRightPanelExpanded ? 100 : 40}
            className={cn(
              'flex flex-col bg-background rounded-2xl border border-border/40 overflow-hidden',
              !isSidebarOpen && isRightPanelExpanded && 'rounded-l-none border-l-0'
            )}
          >
            <RightPanel
              isExpanded={isRightPanelExpanded}
              onToggleExpand={handleRightPanelExpand}
              headerLeft={rightPanelHeader}
            >
              {rightPanel}
            </RightPanel>
          </Panel>
        </>
      )}
    </>
  )

  return (
    <TooltipProvider>
      <div
        className={cn(
          'flex h-full w-full bg-sidebar text-foreground overflow-hidden px-4 pb-3 pt-1',
          !isSidebarOpen ? 'gap-0' : 'gap-2'
        )}
      >
        {!isSidebarOpen && (
          <>
            <div className="max-w-[41px] min-w-[41px] w-[41px] flex flex-col rounded-2xl rounded-r-none border-none shadow-none bg-background overflow-hidden z-20">
              {sidebarElement}
            </div>

            <PanelGroup direction="horizontal" className="flex-1 w-full h-full">
              {contentAndRightPanels}
            </PanelGroup>
          </>
        )}

        {isSidebarOpen && (
          <PanelGroup direction="horizontal" className="flex-1 w-full h-full">
            <Panel
              defaultSize={20}
              minSize={15}
              maxSize={30}
              order={1}
              className={cn('flex flex-col', 'bg-background border border-border/40 overflow-hidden', 'rounded-2xl')}
            >
              {sidebarElement}
            </Panel>
            <ResizeHandle />
            {contentAndRightPanels}
          </PanelGroup>
        )}
      </div>
    </TooltipProvider>
  )
}
