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
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <ChevronLeftIcon className="size-3.5" aria-hidden />
          Minhas trilhas
        </Link>
        <div className="flex items-start justify-between gap-2">
          <div className="grid gap-1">
            <Link
              href={`/trilhas/${outline.id}`}
              className="font-heading text-lg leading-snug font-semibold tracking-tight hover:text-muted-foreground"
            >
              {outline.title}
            </Link>
            <p className="flex gap-4 text-xs">
              <span>{moduleCountLabel(outline.modules.length)}</span>
              <span>{lessonCountLabel(lessonCount)}</span>
            </p>
          </div>
          <TrailActionsMenu trail={outline} />
        </div>
        {/* Na página da trilha, os anéis do cabeçalho já mostram o progresso. */}
        {currentLessonId && (
          <TrailProgress
            progress={outlineProgress(outline)}
            className="[&_[data-slot=progress-track]]:bg-primary/10"
          />
        )}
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
