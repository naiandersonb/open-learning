import { BookOpenIcon, BoxIcon } from "lucide-react"
import Link from "next/link"

import { Rings } from "@/components/rings"
import { TrailProgress } from "@/components/trail-progress"
import { lessonCountLabel, moduleCountLabel } from "@/lib/trails/labels"
import { progressOf } from "@/lib/trails/progress"
import type { TrailSummary } from "@/lib/trails/repository"

import { TrailActionsMenu } from "./trail-actions-menu"
import { TrailColorScope } from "./trail-color-scope"

export function TrailCard({ trail }: { trail: TrailSummary }) {
  return (
    <TrailColorScope color={trail.color} className="flex w-full">
      <article className="relative flex min-h-88 w-full flex-col overflow-hidden border bg-card transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring hover:border-foreground/30">
        <Rings className="-top-44 -left-44 size-88" />
        <div className="mt-auto grid gap-4 px-3 pt-48 pb-3">
          <div className="grid gap-1">
            <h2 className="line-clamp-2 text-lg leading-snug font-semibold tracking-tight">
              <Link
                href={`/trilhas/${trail.id}`}
                className="outline-none after:absolute after:inset-0"
              >
                {trail.title}
              </Link>
            </h2>
            {trail.description && (
              <p className="truncate text-xs text-muted-foreground">
                {trail.description}
              </p>
            )}
          </div>
          <TrailProgress
            progress={progressOf(trail.completedLessonCount, trail.lessonCount)}
          />
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
            <Count icon={BoxIcon} label={moduleCountLabel(trail.moduleCount)} />
            <Count
              icon={BookOpenIcon}
              label={lessonCountLabel(trail.lessonCount)}
            />
          </ul>
        </div>
        <TrailActionsMenu
          trail={trail}
          className="absolute top-2 right-2 z-10"
        />
      </article>
    </TrailColorScope>
  )
}

function Count({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
}) {
  return (
    <li className="flex items-center gap-2">
      <span
        aria-hidden
        className="grid size-5 place-items-center rounded-sm bg-primary/20"
      >
        <Icon className="size-3" />
      </span>
      {label}
    </li>
  )
}
