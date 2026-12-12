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

/** Em que ponto da trilha, de 0 a 100, cada módulo termina. Início e fim ficam de fora. */
export function moduleEndPercents(modules: ModuleLessons[]): number[] {
  const { total } = outlineProgress({ modules })
  let lessonsSoFar = 0
  const ends = new Set<number>()
  for (const { lessons } of modules) {
    lessonsSoFar += lessons.length
    if (lessonsSoFar > 0 && lessonsSoFar < total) {
      ends.add((lessonsSoFar / total) * 100)
    }
  }
  return [...ends]
}
