import { describe, expect, it } from "vitest"

import { filterTrails } from "./search"

const trails = [
  { id: "1", title: "Introdução ao React", description: "Hooks e componentes" },
  { id: "2", title: "Algoritmos", description: null },
  { id: "3", title: "Node.js", description: "APIs com Express" },
]

describe("filterTrails", () => {
  it("devolve tudo com busca vazia", () => {
    expect(filterTrails(trails, "  ")).toBe(trails)
  })

  it("ignora acentos e caixa e busca na descrição", () => {
    expect(filterTrails(trails, "INTRODUCAO").map((t) => t.id)).toEqual(["1"])
    expect(filterTrails(trails, "express").map((t) => t.id)).toEqual(["3"])
  })

  it("exige todos os termos", () => {
    expect(filterTrails(trails, "react hooks").map((t) => t.id)).toEqual(["1"])
    expect(filterTrails(trails, "react express")).toEqual([])
  })
})
