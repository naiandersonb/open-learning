import { describe, expect, it } from "vitest"
import { z } from "zod"

import { formValues, invalidFormState } from "./form-state"

describe("formValues", () => {
  it("lê os campos pedidos e usa string vazia para ausentes", () => {
    const data = new FormData()
    data.set("title", "Go")
    expect(formValues(data, ["title", "description"])).toEqual({
      title: "Go",
      description: "",
    })
  })
})

describe("invalidFormState", () => {
  it("guarda a primeira mensagem de cada campo e preserva os valores", () => {
    const schema = z.object({
      title: z.string().min(1, "obrigatório").min(3, "curto"),
    })
    const result = schema.safeParse({ title: "" })
    if (result.success) throw new Error("esperava falha")

    expect(invalidFormState(result.error, { title: "" })).toEqual({
      status: "error",
      fieldErrors: { title: "obrigatório" },
      values: { title: "" },
    })
  })
})
