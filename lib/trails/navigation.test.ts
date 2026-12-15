import { describe, expect, it } from "vitest"

import {
  activeLessonId,
  adjacentLessons,
  flattenLessons,
  nextLesson,
} from "./navigation"
import type { TrailOutline } from "./repository"

const outline: TrailOutline = {
  id: "t1",
  title: "JavaScript",
  description: null,
  color: "neutral",
  modules: [
    {
      id: "m1",
      title: "Básico",
      lessons: [
        { id: "a", title: "Variáveis", completed: true },
        { id: "b", title: "Funções", completed: false },
      ],
    },
    { id: "m2", title: "Vazio", lessons: [] },
    {
      id: "m3",
      title: "Objetos",
      lessons: [{ id: "c", title: "Classes", completed: false }],
    },
  ],
}

describe("flattenLessons", () => {
  it("mantém a ordem dos módulos e das aulas", () => {
    expect(flattenLessons(outline).map((lesson) => lesson.id)).toEqual([
      "a",
      "b",
      "c",
    ])
  })
})

describe("adjacentLessons", () => {
  it("atravessa módulos, inclusive vazios", () => {
    expect(adjacentLessons(outline, "b")).toEqual({
      previous: { id: "a", title: "Variáveis", completed: true },
      next: { id: "c", title: "Classes", completed: false },
    })
  })

  it("não tem anterior na primeira nem próxima na última", () => {
    expect(adjacentLessons(outline, "a").previous).toBeNull()
    expect(adjacentLessons(outline, "c").next).toBeNull()
  })

  it("devolve nada para aula desconhecida", () => {
    expect(adjacentLessons(outline, "z")).toEqual({
      previous: null,
      next: null,
    })
  })
})

describe("activeLessonId", () => {
  it("lê o id da aula na rota de leitura e de edição", () => {
    expect(activeLessonId("/trilhas/t1/aulas/abc")).toBe("abc")
    expect(activeLessonId("/trilhas/t1/aulas/abc/editar")).toBe("abc")
    expect(activeLessonId("/trilhas/t1")).toBeNull()
  })
})

describe("nextLesson", () => {
  it("devolve a primeira aula pendente na ordem da trilha", () => {
    expect(nextLesson(outline.modules)).toMatchObject({ id: "b" })
  })

  it("devolve null com tudo concluído ou sem aulas", () => {
    expect(
      nextLesson([{ lessons: [{ completed: true }] }, { lessons: [] }])
    ).toBeNull()
    expect(nextLesson([])).toBeNull()
  })
})
