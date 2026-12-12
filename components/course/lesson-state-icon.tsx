import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/** Só o desenho: quem usa informa o estado em texto para leitores de tela. */
export function LessonStateIcon({
  completed,
  className,
}: {
  completed: boolean
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-4 shrink-0 place-items-center rounded-full border",
        completed
          ? "border-primary bg-primary text-primary-foreground"
          : "border-foreground",
        className
      )}
    >
      {completed && <CheckIcon className="size-2.5" strokeWidth={3} />}
    </span>
  )
}
