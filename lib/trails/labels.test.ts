import { describe, expect, it } from "vitest"

import { lessonCountLabel, moduleCountLabel } from "./labels"

describe("rótulos de contagem", () => {
  it("usa singular só para 1", () => {
    expect(moduleCountLabel(1)).toBe("1 módulo")
    expect(moduleCountLabel(0)).toBe("0 módulos")
    expect(lessonCountLabel(1)).toBe("1 aula")
    expect(lessonCountLabel(12)).toBe("12 aulas")
  })
})
