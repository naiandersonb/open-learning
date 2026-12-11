import type { TrailOutline } from "./repository"

export type Progress = {
  completed: number
  total: number
  percent: number
}

export function progressOf(completed: number, total: number): Progress {
  const percent = total === 0 ? 0 : Math.floor((completed / total) * 100)
  return { completed, total, percent }
}

export function outlineProgress(outline: TrailOutline): Progress {
  const lessons = outline.modules.flatMap((module) => module.lessons)
  return progressOf(
    lessons.filter((lesson) => lesson.completed).length,
    lessons.length
  )
}

export function moduleProgress(
  module: TrailOutline["modules"][number]
): Progress {
  return progressOf(
    module.lessons.filter((lesson) => lesson.completed).length,
    module.lessons.length
  )
}

export function progressLabel({ percent }: Progress) {
  return `${percent}% concluído`
}
