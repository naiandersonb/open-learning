import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { initials } from "@/lib/initials"

export function UserAvatar({ name }: { name: string }) {
  return (
    <Avatar className="size-8.75">
      <AvatarFallback className="bg-(--primary-neutral) text-xs font-semibold text-(--primary-neutral-foreground) dark:bg-card dark:text-foreground">
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  )
}
