import { describe, expect, it } from "vitest"

import {
  completedLessonsLabel,
  completedLessonsSentence,
  lessonCountLabel,
  moduleCountLabel,
} from "./labels"
import { progressOf } from "./progress"

describe("rótulos de contagem", () => {
  it("usa singular só para 1", () => {
    expect(moduleCountLabel(1)).toBe("1 módulo")
    expect(moduleCountLabel(0)).toBe("0 módulos")
    expect(lessonCountLabel(1)).toBe("1 aula")
    expect(lessonCountLabel(12)).toBe("12 aulas")
  })

  it("completa com zeros à esquerda quando pedido", () => {
    expect(moduleCountLabel(5, 2)).toBe("05 módulos")
    expect(lessonCountLabel(1, 2)).toBe("01 aula")
    expect(lessonCountLabel(120, 2)).toBe("120 aulas")
  })

  it("concorda “concluída” com o total de aulas", () => {
    expect(completedLessonsSentence(progressOf(3, 12))).toBe(
      "3 de 12 aulas concluídas"
    )
    expect(completedLessonsSentence(progressOf(0, 1))).toBe(
      "0 de 1 aula concluída"
    )
    expect(completedLessonsSentence(progressOf(0, 0))).toBe("0 aulas")
  })

  it("mostra aulas concluídas sobre o total, e só o total quando não há aulas", () => {
    expect(completedLessonsLabel(progressOf(3, 12))).toBe("3 de 12 aulas")
    expect(completedLessonsLabel(progressOf(0, 0))).toBe("0 aulas")
  })
})
