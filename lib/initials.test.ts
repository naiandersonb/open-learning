import { describe, expect, it } from "vitest"

import { trailCover, trailMonogram } from "./cover"

describe("trailMonogram", () => {
  it.each([
    ["TypeScript", "TY"],
    ["Algoritmos e Estruturas", "AE"],
    ["  node   js ", "NJ"],
    ["", "?"],
  ])("gera %s → %s", (title, monogram) => {
    expect(trailMonogram(title)).toBe(monogram)
  })
})

describe("trailCover", () => {
  it("dá sempre a mesma cor para o mesmo id", () => {
    const id = "6f1c2f1e-8d0a-4a8e-9a4a-0f1d2c3b4a5e"
    expect(trailCover(id, "React")).toEqual(trailCover(id, "React"))
  })

  it("varia a cor entre ids diferentes", () => {
    const variants = new Set(
      Array.from(
        { length: 20 },
        (_, index) => trailCover(`trilha-${index}`, "x").variant
      )
    )
    expect(variants.size).toBeGreaterThan(3)
  })
})
