import Link from "next/link"

import { TrailProgress } from "@/components/trail-progress"
import { lessonCountLabel, moduleCountLabel } from "@/lib/trails/labels"
import { progressOf } from "@/lib/trails/progress"
import type { TrailSummary } from "@/lib/trails/repository"

import { TrailActionsMenu } from "./trail-actions-menu"
import { TrailCover } from "./trail-cover"

const updatedFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
})

export function TrailCard({ trail }: { trail: TrailSummary }) {
  return (
    <article className="group relative flex w-full flex-col bg-background transition-colors focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-ring hover:bg-accent">
      <TrailCover
        trailId={trail.id}
        title={trail.title}
        className="aspect-video border-b"
      />
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h2 className="line-clamp-2 font-heading text-lg leading-snug font-medium tracking-tight">
          <Link
            href={`/trilhas/${trail.id}`}
            className="outline-none after:absolute after:inset-0"
          >
            {trail.title}
          </Link>
        </h2>
        {trail.description && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {trail.description}
          </p>
        )}
        <TrailProgress
          progress={progressOf(trail.completedLessonCount, trail.lessonCount)}
          className="mt-auto pt-2"
        />
        <div className="flex items-center justify-between border-t pt-3 font-mono text-xs text-muted-foreground">
          <span>
            {moduleCountLabel(trail.moduleCount)} ·{" "}
            {lessonCountLabel(trail.lessonCount)}
          </span>
          <time dateTime={new Date(trail.updatedAt).toISOString()}>
            {updatedFormatter.format(new Date(trail.updatedAt))}
          </time>
        </div>
      </div>
      <TrailActionsMenu trail={trail} className="absolute top-3 right-3 z-10" />
    </article>
  )
}
