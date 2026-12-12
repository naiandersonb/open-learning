import { ChevronRightIcon } from "lucide-react"
import Link from "next/link"

import { LessonStateIcon } from "./lesson-state-icon"

export function LessonRow({
  href,
  lesson,
}: {
  href: string
  lesson: { title: string; completed: boolean }
}) {
  return (
    <Link
      href={href}
      className="flex min-h-13 items-center gap-4 py-3 pr-6 pl-4 text-sm font-medium hover:bg-accent sm:pr-10 sm:pl-8"
    >
      <span className="grid w-15 shrink-0 place-items-center">
        <LessonStateIcon completed={lesson.completed} />
      </span>
      <span className="min-w-0 flex-1 wrap-anywhere">
        {lesson.title}
        {lesson.completed && <span className="sr-only"> (concluída)</span>}
      </span>
      <ChevronRightIcon className="size-4 shrink-0" aria-hidden />
    </Link>
  )
}
