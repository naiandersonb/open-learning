import { describe, expect, it } from "vitest"

import { ringBands, ringSegments } from "./ring-geometry"

const lessons = (total: number, completed: number) =>
  Array.from({ length: total }, (_, index) => ({
    completed: index < completed,
  }))

const quarter = {
  center: { x: 0, y: 0 },
  radius: 80,
  start: 0,
  sweep: 90,
  gap: 5,
}

describe("ringSegments", () => {
  it("desenha um trecho por aula e marca a próxima", () => {
    const moduleLessons = lessons(4, 2)
    const segments = ringSegments({
      ...quarter,
      lessons: moduleLessons,
      next: moduleLessons[2],
    })

    expect(segments.map((segment) => segment.completion)).toEqual([1, 1, 0, 0])
    expect(segments.map((segment) => segment.isNext)).toEqual([
      false,
      false,
      true,
      false,
    ])
  })

  it("preenche o quarto de círculo de ponta a ponta", () => {
    const segments = ringSegments({ ...quarter, lessons: lessons(3, 0) })

    expect(segments[0].path).toMatch(/^M80 0A/)
    expect(segments[2].path).toMatch(/ 0 80$/)
  })

  it("agrupa aulas quando não cabe um trecho para cada, sem perder nenhuma", () => {
    const segments = ringSegments({ ...quarter, lessons: lessons(60, 30) })

    expect(segments).toHaveLength(15)
    expect(
      segments.reduce((sum, segment) => sum + segment.completion * 4, 0)
    ).toBe(30)
  })

  it("mostra módulo vazio como um trecho pendente", () => {
    expect(ringSegments({ ...quarter, lessons: [] })).toMatchObject([
      { completion: 0, isNext: false },
    ])
  })
})

describe("ringBands", () => {
  const size = { size: 176, core: 66, gap: 5 }

  it.each([1, 4, 12, 40])("mantém %i módulos dentro do desenho", (count) => {
    const bands = ringBands(
      Array.from({ length: count }, () => ({ lessons: [] })),
      size
    )
    const last = bands[count - 1]

    expect(bands.every((band) => band.width > 0)).toBe(true)
    expect(last.radius + last.width / 2).toBeLessThanOrEqual(size.size)
  })
})
