import type { Metadata } from "next"
import { ArrowLeftIcon, ArrowRightIcon, FilePenLineIcon } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

import { LessonActions } from "@/components/lessons/lesson-actions"
import { LessonCompletionButton } from "@/components/lessons/lesson-completion-button"
import { LessonToc } from "@/components/lessons/lesson-toc"
import { LessonViewer } from "@/components/lessons/lesson-viewer"
import { buttonVariants } from "@/components/ui/button"
import { requireUser } from "@/lib/auth/session"
import { extractHeadings, isLessonDocumentEmpty } from "@/lib/lessons/content"
import { adjacentLessons } from "@/lib/trails/navigation"
import { getLesson, getTrailOutline } from "@/lib/trails/repository"
import { idSchema } from "@/lib/trails/validation"

type LessonPageProps = PageProps<"/trilhas/[trailId]/aulas/[lessonId]">

async function loadLesson(params: LessonPageProps["params"]) {
  const { trailId, lessonId } = await params
  if (!idSchema.safeParse(lessonId).success) notFound()

  const user = await requireUser()
  const lesson = await getLesson(user.id, lessonId)
  if (!lesson || lesson.trailId !== trailId) notFound()
  return { user, lesson }
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { lesson } = await loadLesson(params)
  return { title: lesson.title }
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { user, lesson } = await loadLesson(params)
  const outline = await getTrailOutline(user.id, lesson.trailId)
  const { previous, next } = outline
    ? adjacentLessons(outline, lesson.id)
    : { previous: null, next: null }
  const lessonPath = `/trilhas/${lesson.trailId}/aulas`
  const headings = extractHeadings(lesson.content)

  return (
    <div className="flex">
      <main className="min-w-0 flex-1 pb-20 xl:border-r">
        <article className="grid">
          <header className="grid gap-4 border-b px-6 pt-12 pb-8 sm:px-10">
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              {lesson.moduleTitle}
            </p>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h1 className="font-heading text-4xl leading-tight font-medium tracking-[-0.04em] sm:text-5xl">
                {lesson.title}
              </h1>
              <LessonActions
                lesson={lesson}
                editHref={`${lessonPath}/${lesson.id}/editar`}
              />
            </div>
          </header>

          {lesson.content && !isLessonDocumentEmpty(lesson.content) ? (
            <div className="max-w-3xl px-6 py-10 sm:px-10">
              <LessonViewer content={lesson.content} />
            </div>
          ) : (
            <section className="flex flex-col items-start gap-4 px-6 py-14 sm:px-10">
              <span className="grid size-12 -rotate-6 place-items-center border-2 border-[#121212] bg-[#f9c6d8] text-[#121212]">
                <FilePenLineIcon aria-hidden />
              </span>
              <h2 className="font-heading text-2xl font-medium tracking-tight">
                Aula sem conteúdo
              </h2>
              <p className="max-w-sm text-sm text-muted-foreground">
                Adicione textos, vídeos do YouTube, exemplos de código e links
                no editor.
              </p>
              <Link
                href={`${lessonPath}/${lesson.id}/editar`}
                className={buttonVariants({ size: "sm" })}
              >
                Escrever conteúdo
              </Link>
            </section>
          )}

          <section
            aria-label="Conclusão da aula"
            className="border-t px-6 py-7 sm:px-10"
          >
            <LessonCompletionButton
              lessonId={lesson.id}
              completed={lesson.completed}
            />
          </section>

          <nav
            aria-label="Navegação entre aulas"
            className="grid grid-cols-2 border-y"
          >
            {previous ? (
              <Link
                href={`${lessonPath}/${previous.id}`}
                className="grid gap-1.5 border-r px-6 py-6 hover:bg-accent sm:px-10"
              >
                <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                  <ArrowLeftIcon className="size-3" aria-hidden /> Anterior
                </span>
                <span className="text-lg font-medium">{previous.title}</span>
              </Link>
            ) : null}
            {next && (
              <Link
                href={`${lessonPath}/${next.id}`}
                className="col-start-2 grid justify-items-end gap-1.5 px-6 py-6 text-right hover:bg-accent sm:px-10"
              >
                <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                  Próxima <ArrowRightIcon className="size-3" aria-hidden />
                </span>
                <span className="text-lg font-medium">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>
      </main>
      {headings.length > 0 && (
        <aside className="sticky top-30 hidden h-fit w-60 shrink-0 px-6 py-12 xl:block">
          <LessonToc headings={headings} />
        </aside>
      )}
    </div>
  )
}
