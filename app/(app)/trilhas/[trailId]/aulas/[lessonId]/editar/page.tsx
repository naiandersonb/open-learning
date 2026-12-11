import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { LessonEditor } from "@/components/lessons/lesson-editor"
import { requireUser } from "@/lib/auth/session"
import { getLesson } from "@/lib/trails/repository"
import { idSchema } from "@/lib/trails/validation"

export const metadata: Metadata = { title: "Editar aula" }

export default async function EditLessonPage({
  params,
}: PageProps<"/trilhas/[trailId]/aulas/[lessonId]/editar">) {
  const { trailId, lessonId } = await params
  if (!idSchema.safeParse(lessonId).success) notFound()

  const user = await requireUser()
  const lesson = await getLesson(user.id, lessonId)
  if (!lesson || lesson.trailId !== trailId) notFound()

  return (
    <main className="max-w-5xl px-6 pt-10 pb-20 sm:px-10">
      <p className="mb-6 font-mono text-xs tracking-widest text-muted-foreground uppercase">
        {lesson.moduleTitle}
      </p>
      <LessonEditor
        lesson={lesson}
        viewHref={`/trilhas/${trailId}/aulas/${lesson.id}`}
      />
    </main>
  )
}
