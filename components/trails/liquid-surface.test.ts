import { describe, expect, it } from "vitest"

import { flatClipPath, LiquidSurface } from "./liquid-surface"

const SIZE = { width: 300, height: 400 }
const FRAME = 1 / 60

function runUntilCalm(surface: LiquidSurface, maxSeconds = 30) {
  let seconds = 0
  while (surface.advance(FRAME, SIZE)) {
    seconds += FRAME
    if (seconds > maxSeconds) throw new Error("O líquido não parou")
  }
}

describe("LiquidSurface", () => {
  it("sobe até o alvo e para", () => {
    const surface = new LiquidSurface()
    surface.target = 60

    runUntilCalm(surface)

    expect(surface.level).toBeCloseTo(60, 1)
    expect(surface.surfaceY(SIZE.height)).toBeCloseTo(160, 0)
  })

  it("continua parado quando a trilha está em 0%", () => {
    expect(new LiquidSurface().advance(FRAME, SIZE)).toBe(false)
  })

  it("ondula quando é agitado e volta a ficar plano", () => {
    const surface = new LiquidSurface()
    surface.target = 50
    surface.settle()
    const calm = surface.clipPath(SIZE)

    surface.stir(0.5, 30)

    expect(surface.advance(FRAME, SIZE)).toBe(true)
    expect(surface.clipPath(SIZE)).not.toBe(calm)
    runUntilCalm(surface)
    surface.settle()
    expect(surface.clipPath(SIZE)).toBe(calm)
  })
})

describe("flatClipPath", () => {
  it("não mostra a borda do líquido em 0%", () => {
    expect(flatClipPath(0, 3)).toContain("calc(100% - 0px)")
    expect(flatClipPath(40, 3)).toContain("calc(60% - 3px)")
  })
})
