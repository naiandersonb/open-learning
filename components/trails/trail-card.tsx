import Link from "next/link"

import { completedLessonsLabel, moduleCountLabel } from "@/lib/trails/labels"
import { outlineProgress } from "@/lib/trails/progress"
import type { TrailSummary } from "@/lib/trails/repository"

import { ProgressRings } from "./progress-rings"
import { TrailActionsMenu } from "./trail-actions-menu"
import { TrailColorScope } from "./trail-color-scope"

export function TrailCard({ trail }: { trail: TrailSummary }) {
  return (
    <TrailColorScope color={trail.color} className="flex w-full min-w-0">
      <article className="relative flex min-h-82 w-full min-w-0 flex-col overflow-hidden border bg-card transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring hover:border-foreground/30">
        <ProgressRings
          modules={trail.modules}
          variant="card"
          className="size-44"
        />
        <div className="mt-auto grid gap-1.5 p-4">
          <h2 className="line-clamp-2 text-lg leading-snug font-semibold tracking-tight">
            <Link
              href={`/trilhas/${trail.id}`}
              className="outline-none after:absolute after:inset-0"
            >
              {trail.title}
            </Link>
          </h2>
          {trail.description && (
            <p className="line-clamp-2 text-[0.8125rem] text-muted-foreground">
              {trail.description}
            </p>
          )}
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem]">
            <span>{moduleCountLabel(trail.modules.length)}</span>
            <span>{completedLessonsLabel(outlineProgress(trail))}</span>
          </p>
        </div>
        <TrailActionsMenu
          trail={trail}
          className="absolute top-2 right-2 z-10"
        />
      </article>
    </TrailColorScope>
  )
}
