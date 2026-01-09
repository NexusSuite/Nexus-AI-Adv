import { motion } from 'framer-motion'
import { cn } from '@nexus/lib'
import { Icons } from '@nexus/icons'
import { getAgentConfig, getAgentSolidColor } from '@nexus/config'

export const AssistantAvatar = ({ agentId, isThinking }: { agentId: string; isThinking?: boolean }) => {
  const config = getAgentConfig(agentId)

  return (
    <div className="relative">
      {isThinking && (
        <motion.div
          className={cn('absolute -inset-1 rounded-full opacity-40 blur-md', config.gradient)}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}
      <div
        className={cn(
          'relative w-9 h-9 rounded-full flex items-center justify-center shrink-0 border-2 border-white/10 z-10 transition-all duration-300',
          getAgentSolidColor(config.color || '')
        )}
      >
        <Icons.Sparkles size={16} className="text-white" />
      </div>
    </div>
  )
}
