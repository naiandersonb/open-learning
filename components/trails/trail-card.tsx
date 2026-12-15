import Link from "next/link"

import { Progress, ProgressLabel } from "@/components/ui/progress"
import {
  completedLessonsSentence,
  lessonCountLabel,
  moduleCountLabel,
} from "@/lib/trails/labels"
import { outlineProgress } from "@/lib/trails/progress"
import type { TrailSummary } from "@/lib/trails/repository"

import { TrailActionsMenu } from "./trail-actions-menu"
import { TrailColorScope } from "./trail-color-scope"

const TAG_DIGITS = 2

export function TrailCard({ trail }: { trail: TrailSummary }) {
  const progress = outlineProgress(trail)

  return (
    <TrailColorScope color={trail.color} className="flex w-full min-w-0">
      <article className="group/card relative flex w-full min-w-0 flex-col rounded-lg border bg-card transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring hover:border-foreground/30">
        <div className="flex flex-1 flex-col pt-5.75 pr-3 pb-2.5 pl-3.75">
          <h2 className="mr-8 line-clamp-2 text-lg leading-6 font-bold">
            <Link
              href={`/trilhas/${trail.id}`}
              className="outline-none after:absolute after:inset-0 after:z-10"
            >
              {trail.title}
            </Link>
          </h2>
          {trail.description && (
            <p className="mt-1 line-clamp-3 max-w-120 text-sm leading-4.5 text-muted-foreground">
              {trail.description}
            </p>
          )}
          <Progress
            value={progress.percent}
            className="mt-auto justify-between gap-x-3 gap-y-1.75 pt-7.25 [&_[data-slot=progress-indicator]]:rounded-full [&_[data-slot=progress-track]]:h-1.25 [&_[data-slot=progress-track]]:bg-primary/23"
          >
            <ProgressLabel className="text-sm leading-4.5">
              {completedLessonsSentence(progress)}
            </ProgressLabel>
            <span
              aria-hidden
              className="pr-3 text-sm leading-4.5 text-muted-foreground"
            >
              {progress.percent}%
            </span>
          </Progress>
        </div>
        <div className="flex gap-1.5 border-t px-3.75 pt-1.75 pb-2.25 dark:pt-2 dark:pb-2">
          <TrailTag>
            {moduleCountLabel(trail.modules.length, TAG_DIGITS)}
          </TrailTag>
          <TrailTag>{lessonCountLabel(progress.total, TAG_DIGITS)}</TrailTag>
        </div>
        <TrailActionsMenu
          trail={trail}
          className="absolute top-2 right-2 z-20 text-muted-foreground opacity-0 group-hover/card:opacity-100 focus-visible:opacity-100 aria-expanded:opacity-100 pointer-coarse:opacity-100"
        />
      </article>
    </TrailColorScope>
  )
}

function TrailTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-lg border px-1.5 text-[0.625rem] leading-4 font-medium text-primary-text uppercase">
      {children}
    </span>
  )
}
