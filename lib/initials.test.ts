import { describe, expect, it } from "vitest"

import { initials } from "./initials"

describe("initials", () => {
  it.each([
    ["Ana", "AN"],
    ["Ana Souza Lima", "AS"],
    ["  ana   souza ", "AS"],
    ["", "?"],
  ])("gera %s → %s", (name, expected) => {
    expect(initials(name)).toBe(expected)
  })
})
