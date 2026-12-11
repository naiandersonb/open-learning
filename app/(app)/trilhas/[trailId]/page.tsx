import type { Metadata } from "next"
import { ChevronRightIcon, LayersIcon } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

import { NewModuleButton } from "@/components/course/new-module-button"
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
      <header className="grid gap-4 border-b px-6 pt-12 pb-10 sm:px-10">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Trilha · {moduleCountLabel(outline.modules.length)} ·{" "}
          {lessonCountLabel(flattenLessons(outline).length)}
        </p>
        <h1 className="max-w-3xl font-heading text-4xl leading-tight font-medium tracking-[-0.04em] sm:text-5xl">
          {outline.title}
          {outline.description && (
            <>
              .{" "}
              <span className="text-soft-foreground">
                {outline.description}
              </span>
            </>
          )}
        </h1>
      </header>

      {outline.modules.length === 0 ? (
        <section className="flex flex-col items-start gap-4 border-b px-6 py-14 sm:px-10">
          <span className="grid size-12 -rotate-6 place-items-center border-2 border-[#121212] bg-[#8fc4ee] text-[#121212]">
            <LayersIcon />
          </span>
          <h2 className="font-heading text-2xl font-medium tracking-tight">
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
              <div className="flex items-center gap-4 border-b bg-accent px-6 py-5 sm:px-10">
                <span
                  aria-hidden
                  className={`grid size-9 shrink-0 -rotate-6 place-items-center border-2 border-[#121212] font-mono text-sm text-[#121212] ${MODULE_TILES[index % MODULE_TILES.length]}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="flex-1 font-heading text-xl font-medium tracking-tight sm:text-2xl">
                  {module.title}
                </h2>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">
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
                        <span className="w-9 font-mono text-xs text-muted-foreground">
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

const MODULE_TILES = [
  "bg-[#8fc4ee]",
  "bg-[#f2845c]",
  "bg-[#f4c552]",
  "bg-[#f9c6d8]",
] as const

function LessonStateChip({ completed }: { completed: boolean }) {
  return completed ? (
    <span className="border border-state-done bg-state-done px-2 py-0.5 font-mono text-[11px] tracking-wider text-on-state uppercase">
      concluída
    </span>
  ) : (
    <span className="border px-2 py-0.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
      a fazer
    </span>
  )
}
