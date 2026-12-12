export type Progress = {
  completed: number
  total: number
  percent: number
}

export type ModuleLessons = { lessons: { completed: boolean }[] }

export function progressOf(completed: number, total: number): Progress {
  const percent = total === 0 ? 0 : Math.floor((completed / total) * 100)
  return { completed, total, percent }
}

export function moduleProgress({ lessons }: ModuleLessons): Progress {
  return progressOf(
    lessons.filter((lesson) => lesson.completed).length,
    lessons.length
  )
}

export function outlineProgress(outline: {
  modules: ModuleLessons[]
}): Progress {
  return moduleProgress({
    lessons: outline.modules.flatMap((module) => module.lessons),
  })
}

export function progressLabel({ percent }: Progress) {
  return `${percent}% concluído`
}
