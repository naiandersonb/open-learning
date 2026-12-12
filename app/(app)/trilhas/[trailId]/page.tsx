import type { Metadata } from "next"
import { LayersIcon } from "lucide-react"
import { notFound } from "next/navigation"

import { LessonRow } from "@/components/course/lesson-row"
import { ModuleHoverHighlight } from "@/components/course/module-hover-highlight"
import { NewModuleButton } from "@/components/course/new-module-button"
import { ModuleRing } from "@/components/trails/module-ring"
import { ProgressRings } from "@/components/trails/progress-rings"
import { requireUser } from "@/lib/auth/session"
import { completedLessonsLabel } from "@/lib/trails/labels"
import { moduleProgress, outlineProgress } from "@/lib/trails/progress"
import { getTrailOutline } from "@/lib/trails/repository"

export async function generateMetadata({
  params,
}: PageProps<"/trilhas/[trailId]">): Promise<Metadata> {
  const { trailId } = await params
  const user = await requireUser()
  const outline = await getTrailOutline(user.id, trailId)
  return { title: outline?.title ?? "Trilha" }
}

export default async function TrailPage({
  params,
}: PageProps<"/trilhas/[trailId]">) {
  const { trailId } = await params
  const user = await requireUser()
  const outline = await getTrailOutline(user.id, trailId)
  if (!outline) notFound()

  const progress = outlineProgress(outline)

  return (
    <main className="pb-20">
      <header className="relative flex min-h-94 flex-wrap-reverse overflow-hidden border-b bg-card">
        <div className="flex min-w-0 flex-[1_1_20rem] flex-col justify-end gap-3 p-6 sm:p-10">
          <h1 className="font-heading text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-balance wrap-anywhere">
            {outline.title}
          </h1>
          {outline.description && (
            <p className="max-w-100 text-muted-foreground">
              {outline.description}
            </p>
          )}
          <p className="text-sm font-medium">
            {completedLessonsLabel(progress)}
            {progress.total > 0 &&
              (progress.total === 1 ? " concluída" : " concluídas")}
          </p>
        </div>
        <ProgressRings
          modules={outline.modules}
          variant="header"
          className="-mt-1 -mr-1 ml-auto w-89 max-w-full self-end"
        />
        <ModuleHoverHighlight moduleIds={outline.modules.map(({ id }) => id)} />
      </header>

      {outline.modules.length === 0 ? (
        <section className="flex flex-col items-start gap-4 border-b px-6 py-14 sm:px-10">
          <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
            <LayersIcon />
          </span>
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            Comece pelo primeiro módulo
          </h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            Divida a trilha em módulos ou tópicos, como “Fundamentos” ou
            “Testes”, e adicione aulas em cada um.
          </p>
          <NewModuleButton trailId={outline.id} variant="default" />
        </section>
      ) : (
        <ol>
          {outline.modules.map((module, index) => (
            <li key={module.id} data-module={module.id} className="border-b">
              <div className="flex items-center gap-4 border-b bg-primary/10 py-3 pr-6 pl-4 sm:pr-10 sm:pl-8">
                <ModuleRing number={index + 1} module={module} />
                <h2 className="min-w-0 flex-1 font-heading text-lg leading-snug font-semibold tracking-tight wrap-anywhere">
                  {module.title}
                </h2>
                <span className="shrink-0 text-sm font-medium">
                  {completedLessonsLabel(moduleProgress(module))}
                </span>
              </div>
              {module.lessons.length > 0 ? (
                <ul className="divide-y">
                  {module.lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <LessonRow
                        href={`/trilhas/${outline.id}/aulas/${lesson.id}`}
                        lesson={lesson}
                      />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-6 py-4 text-sm text-muted-foreground sm:px-10">
                  Sem aulas ainda. Use “Nova aula” no módulo, na barra lateral.
                </p>
              )}
            </li>
          ))}
        </ol>
      )}
    </main>
  )
}
