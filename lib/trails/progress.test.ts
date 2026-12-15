import { describe, expect, it } from "vitest"

import {
  moduleEndPercents,
  moduleProgress,
  outlineProgress,
  progressLabel,
  progressOf,
} from "./progress"
import type { TrailOutline } from "./repository"

describe("progressOf", () => {
  it("calcula o percentual arredondando para baixo", () => {
    expect(progressOf(1, 3)).toEqual({ completed: 1, total: 3, percent: 33 })
    expect(progressOf(2, 3).percent).toBe(66)
    expect(progressOf(3, 3).percent).toBe(100)
  })

  it("trata trilha sem aulas como 0%", () => {
    expect(progressOf(0, 0)).toEqual({ completed: 0, total: 0, percent: 0 })
  })
})

describe("progresso da trilha e do módulo", () => {
  const outline: TrailOutline = {
    id: "t1",
    title: "Go",
    description: null,
    color: "neutral",
    modules: [
      {
        id: "m1",
        title: "Básico",
        lessons: [
          { id: "a", title: "Tipos", completed: true },
          { id: "b", title: "Funções", completed: true },
        ],
      },
      {
        id: "m2",
        title: "Concorrência",
        lessons: [{ id: "c", title: "Goroutines", completed: false }],
      },
      { id: "m3", title: "Vazio", lessons: [] },
    ],
  }

  it("soma as aulas de todos os módulos", () => {
    expect(outlineProgress(outline)).toEqual({
      completed: 2,
      total: 3,
      percent: 66,
    })
  })

  it("conta só as aulas do módulo", () => {
    expect(moduleProgress(outline.modules[0])).toMatchObject({
      completed: 2,
      total: 2,
      percent: 100,
    })
    expect(moduleProgress(outline.modules[2])).toMatchObject({
      completed: 0,
      total: 0,
      percent: 0,
    })
  })

  it("formata o rótulo", () => {
    expect(progressLabel(progressOf(1, 4))).toBe("25% concluído")
  })
})

describe("moduleEndPercents", () => {
  const modules = (...lessonCounts: number[]) =>
    lessonCounts.map((count) => ({
      lessons: Array.from({ length: count }, () => ({ completed: false })),
    }))

  it("marca o fim de cada módulo, menos o do último", () => {
    expect(moduleEndPercents(modules(1, 2, 1))).toEqual([25, 75])
  })

  it("ignora módulos vazios", () => {
    expect(moduleEndPercents(modules(0, 2, 0, 2, 0))).toEqual([50])
    expect(moduleEndPercents(modules(0, 0))).toEqual([])
    expect(moduleEndPercents([])).toEqual([])
  })
})
