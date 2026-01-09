import { Icons } from '@nexus/icons'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Separator,
  IconButton,
} from '../index'
import { PageType } from '@nexus/types'
import { navItems } from '@nexus/config'

interface IconRailProps {
  activePage: PageType
  onIconClick: (page: PageType) => void
  onSettingsClick: () => void
}

export default function IconRail({ activePage, onIconClick, onSettingsClick }: IconRailProps) {
  return (
    <aside className="w-10 h-full flex flex-col items-center py-2 shrink-0 z-20 gap-2 overflow-y-auto overflow-x-hidden no-scrollbar">
      <nav className="flex-1 flex flex-col gap-3 w-full px-1.5 items-center">
        {navItems.map((item) => (
          <IconButton
            key={item.id}
            icon={item.icon}
            label={item.label}
            isActive={activePage === item.id}
            onClick={() => onIconClick(item.id)}
            size="md"
            rounded="lg"
            tooltipSide="right"
          />
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="mt-auto flex flex-col items-center gap-3 w-full px-1.5 pb-3">
        {/* Settings Button */}
        <IconButton
          icon={Icons.Settings}
          label="Settings"
          isActive={activePage === 'settings'}
          onClick={onSettingsClick}
          size="md"
          rounded="lg"
          tooltipSide="right"
        />

        {/* Separator */}
        <Separator className="w-4 bg-border/40" />

        {/* User Avatar */}
        <Tooltip>
          <TooltipTrigger>
            <Avatar className="h-6 w-6 round ring-1 ring-border/50 hover:ring-primary/40 transition-all cursor-pointer">
              <AvatarImage src="" />
              <AvatarFallback className="round bg-gradient-to-br from-brand-blue/10 to-brand-deep-purple/10 text-[9px] text-foreground font-medium">
                ME
              </AvatarFallback>
            </Avatar>
          </TooltipTrigger>
          <TooltipContent side="right">Profile</TooltipContent>
        </Tooltip>
      </div>
    </aside>
  )
}
