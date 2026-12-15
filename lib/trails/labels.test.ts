import { describe, expect, it } from "vitest"

import {
  completedLessonsLabel,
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

  it("mostra aulas concluídas sobre o total, e só o total quando não há aulas", () => {
    expect(completedLessonsLabel(progressOf(3, 12))).toBe("3 de 12 aulas")
    expect(completedLessonsLabel(progressOf(0, 0))).toBe("0 aulas")
  })
})
