import type { Metadata } from "next"
import { ChevronRightIcon, LayersIcon } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

import { NewModuleButton } from "@/components/course/new-module-button"
import { Rings } from "@/components/rings"
import { requireUser } from "@/lib/auth/session"
import { lessonCountLabel, moduleCountLabel } from "@/lib/trails/labels"
import { flattenLessons } from "@/lib/trails/navigation"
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

  return (
    <main className="pb-20">
      <header className="relative overflow-hidden border-b bg-card px-6 pt-16 pb-10 sm:px-10">
        <Rings className="-top-44 -right-44 size-88" />
        <div className="relative grid max-w-2xl gap-3 pr-24 sm:pr-0">
          <p className="text-sm text-muted-foreground">
            {moduleCountLabel(outline.modules.length)} ·{" "}
            {lessonCountLabel(flattenLessons(outline).length)}
          </p>
          <h1 className="font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
            {outline.title}
          </h1>
          {outline.description && (
            <p className="text-muted-foreground">{outline.description}</p>
          )}
        </div>
      </header>

      {outline.modules.length === 0 ? (
        <section className="flex flex-col items-start gap-4 border-b px-6 py-14 sm:px-10">
          <span className="grid size-12 place-items-center rounded-md bg-primary text-primary-foreground">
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
            <li key={module.id} className="border-b">
              <div className="flex items-center gap-4 border-b bg-muted px-6 py-4 sm:px-10">
                <span
                  aria-hidden
                  className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-sm font-semibold text-primary-foreground tabular-nums"
                >
                  {index + 1}
                </span>
                <h2 className="flex-1 font-heading text-lg font-semibold tracking-tight">
                  {module.title}
                </h2>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {lessonCountLabel(module.lessons.length)}
                </span>
              </div>
              {module.lessons.length > 0 ? (
                <ul className="divide-y">
                  {module.lessons.map((lesson, lessonIndex) => (
                    <li key={lesson.id}>
                      <Link
                        href={`/trilhas/${outline.id}/aulas/${lesson.id}`}
                        className="flex items-center gap-4 px-6 py-3.5 text-[15px] hover:bg-accent sm:px-10"
                      >
                        <span className="w-9 text-center text-xs text-muted-foreground tabular-nums">
                          {index + 1}.{lessonIndex + 1}
                        </span>
                        <span className="flex-1">{lesson.title}</span>
                        <LessonStateChip completed={lesson.completed} />
                        <ChevronRightIcon
                          className="size-4 text-muted-foreground"
                          aria-hidden
                        />
                      </Link>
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

function LessonStateChip({ completed }: { completed: boolean }) {
  return completed ? (
    <span className="rounded-full border border-transparent bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
      Concluída
    </span>
  ) : (
    <span className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">
      A fazer
    </span>
  )
}
