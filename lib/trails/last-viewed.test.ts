import { describe, expect, it } from "vitest"

import { lastTrail } from "./last-viewed"

const trails = [{ id: "recente" }, { id: "antiga" }]

describe("lastTrail", () => {
  it("usa a trilha registrada no navegador", () => {
    expect(lastTrail(trails, "antiga")).toEqual({
      trail: { id: "antiga" },
      viewed: true,
    })
  })

  it("cai na atualizada por último quando o registro falta ou foi excluído", () => {
    const expected = { trail: { id: "recente" }, viewed: false }
    expect(lastTrail(trails, undefined)).toEqual(expected)
    expect(lastTrail(trails, "excluida")).toEqual(expected)
  })

  it("não devolve nada sem trilhas", () => {
    expect(lastTrail([], "antiga")).toBeNull()
  })
})
