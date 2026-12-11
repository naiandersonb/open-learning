function countLabel(count: number, singular: string, plural: string) {
  return `${count} ${count === 1 ? singular : plural}`
}

export const moduleCountLabel = (count: number) =>
  countLabel(count, "módulo", "módulos")

export const lessonCountLabel = (count: number) =>
  countLabel(count, "aula", "aulas")
