import { Avatar, AvatarFallback } from '../../../../index'

export const UserAvatar = () => (
  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20 overflow-hidden shrink-0">
    <Avatar className="h-full w-full">
      <AvatarFallback className="bg-transparent text-[10px] font-bold text-primary">YOU</AvatarFallback>
    </Avatar>
  </div>
)
