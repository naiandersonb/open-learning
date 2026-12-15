import type { TrailOutline } from "./repository"

export type LessonLink = { id: string; title: string }

export function flattenLessons(outline: TrailOutline): LessonLink[] {
  return outline.modules.flatMap((module) => module.lessons)
}

/** Primeira aula ainda não concluída, na ordem da trilha. */
export function nextLesson<Lesson extends { completed: boolean }>(
  modules: { lessons: Lesson[] }[]
): Lesson | null {
  return (
    modules
      .flatMap((module) => module.lessons)
      .find((lesson) => !lesson.completed) ?? null
  )
}

export function adjacentLessons(outline: TrailOutline, lessonId: string) {
  const lessons = flattenLessons(outline)
  const index = lessons.findIndex((lesson) => lesson.id === lessonId)
  if (index === -1) return { previous: null, next: null }

  return {
    previous: lessons[index - 1] ?? null,
    next: lessons[index + 1] ?? null,
  }
}

export function activeLessonId(pathname: string): string | null {
  return pathname.match(/\/aulas\/([^/]+)/)?.[1] ?? null
}
