import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { initials } from "@/lib/initials"

export function UserAvatar({ name }: { name: string }) {
  return (
    <Avatar className="size-10">
      <AvatarFallback className="text-xs font-semibold text-foreground">
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  )
}
