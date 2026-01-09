import { Activity } from '../../../workspace/Activity'
import { Insights } from '../../../workspace/Insights'
import { Message } from '@nexus/types'

interface ChatSidebarProps {
  isThinking: boolean
  activeTab: string
  messages?: Message[]
  thirdMessages?: Message[]
  isAskMode?: boolean
}

export default function ChatSidebar({
  isThinking,
  activeTab,
  messages = [],
}: ChatSidebarProps) {
  const renderContent = () => {
    switch (activeTab) {
      case 'Activity':
        return <Activity isThinking={isThinking} />
      case 'Insights':
        return <Insights messages={messages} />
      default:
        return <Activity isThinking={isThinking} />
    }
  }

  return (
    <div className="flex flex-col h-full w-full bg-background">
      <div className="flex-1 overflow-hidden p-3">{renderContent()}</div>
    </div>
  )
}
