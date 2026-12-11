import { describe, expect, it } from "vitest"

import { signInSchema, signUpSchema } from "./validation"

describe("signInSchema", () => {
  it("exige e-mail válido e senha", () => {
    const result = signInSchema.safeParse({
      email: "nao-e-email",
      password: "",
    })
    expect(result.success).toBe(false)
    expect(result.error?.issues.map((issue) => issue.path[0])).toEqual([
      "email",
      "password",
    ])
  })
})

describe("signUpSchema", () => {
  it("exige nome e senha com pelo menos 8 caracteres", () => {
    const result = signUpSchema.safeParse({
      name: " ",
      email: "ana@exemplo.com",
      password: "1234567",
    })
    const messages = result.error?.issues.map((issue) => issue.message)
    expect(messages).toHaveLength(2)
    expect(messages).toEqual(
      expect.arrayContaining([
        "Informe seu nome.",
        "A senha precisa de pelo menos 8 caracteres.",
      ])
    )
  })

  it("aceita dados completos", () => {
    expect(
      signUpSchema.safeParse({
        name: "Ana",
        email: "ana@exemplo.com",
        password: "12345678",
      }).success
    ).toBe(true)
  })
})
