"use client"

import { ChevronLeftIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { TrailProgress } from "@/components/trail-progress"
import { TrailActionsMenu } from "@/components/trails/trail-actions-menu"
import { lessonCountLabel, moduleCountLabel } from "@/lib/trails/labels"
import { activeLessonId, flattenLessons } from "@/lib/trails/navigation"
import { outlineProgress } from "@/lib/trails/progress"
import type { TrailOutline } from "@/lib/trails/repository"

import { ModuleSection } from "./module-section"
import { NewModuleButton } from "./new-module-button"

export function CourseSidebar({ outline }: { outline: TrailOutline }) {
  const currentLessonId = activeLessonId(usePathname())
  const lessonCount = flattenLessons(outline).length

  return (
    <nav aria-label="Conteúdo da trilha" className="flex flex-col">
      <div className="grid gap-4 border-b p-6">
        <Link
          href="/"
          className="flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground"
        >
          <ChevronLeftIcon className="size-3.5" aria-hidden />
          Minhas trilhas
        </Link>
        <div className="flex items-start justify-between gap-2">
          <div className="grid gap-1">
            <Link
              href={`/trilhas/${outline.id}`}
              className="font-heading text-xl leading-tight font-medium tracking-tight hover:text-muted-foreground"
            >
              {outline.title}
            </Link>
            <p className="font-mono text-xs text-muted-foreground">
              {moduleCountLabel(outline.modules.length)} ·{" "}
              {lessonCountLabel(lessonCount)}
            </p>
          </div>
          <TrailActionsMenu trail={outline} />
        </div>
        <TrailProgress progress={outlineProgress(outline)} />
      </div>
      <div>
        {outline.modules.map((module) => (
          <ModuleSection
            key={module.id}
            trailId={outline.id}
            module={module}
            activeLessonId={currentLessonId}
          />
        ))}
      </div>
      <div className="p-5">
        <NewModuleButton trailId={outline.id} className="w-full" />
      </div>
    </nav>
  )
}
