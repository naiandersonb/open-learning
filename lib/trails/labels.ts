import type { Progress } from "./progress"

/** `minDigits` completa o número com zeros à esquerda: 5 vira "05". */
function countLabel(
  count: number,
  singular: string,
  plural: string,
  minDigits = 1
) {
  const number = String(count).padStart(minDigits, "0")
  return `${number} ${count === 1 ? singular : plural}`
}

export const moduleCountLabel = (count: number, minDigits?: number) =>
  countLabel(count, "módulo", "módulos", minDigits)

export const lessonCountLabel = (count: number, minDigits?: number) =>
  countLabel(count, "aula", "aulas", minDigits)

export const completedLessonsLabel = ({ completed, total }: Progress) =>
  total === 0
    ? lessonCountLabel(total)
    : `${completed} de ${lessonCountLabel(total)}`

export const completedLessonsSentence = (progress: Progress) => {
  const label = completedLessonsLabel(progress)
  if (progress.total === 0) return label
  return `${label} ${progress.total === 1 ? "concluída" : "concluídas"}`
}
