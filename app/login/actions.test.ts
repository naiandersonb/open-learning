import { describe, expect, it, vi } from "vitest"

import { initialFormState } from "@/lib/form-state"

const auth = vi.hoisted(() => ({
  signIn: { email: vi.fn() },
  signUp: { email: vi.fn() },
  signOut: vi.fn(),
}))

vi.mock("@/lib/auth/server", () => ({ auth }))
vi.mock("next/navigation", () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`)
  }),
}))

const { signInAction, signUpAction } = await import("./actions")

function form(fields: Record<string, string>) {
  const data = new FormData()
  for (const [key, value] of Object.entries(fields)) data.set(key, value)
  return data
}

describe("signInAction", () => {
  it("valida antes de chamar o Neon Auth e não devolve a senha", async () => {
    const state = await signInAction(
      initialFormState,
      form({ email: "x", password: "segredo" })
    )

    expect(state.fieldErrors?.email).toBe("Informe um e-mail válido.")
    expect(state.values).toEqual({ email: "x" })
    expect(auth.signIn.email).not.toHaveBeenCalled()
  })

  it("mostra mensagem de credenciais recusadas", async () => {
    auth.signIn.email.mockResolvedValue({
      error: { status: 401, code: "INVALID_EMAIL_OR_PASSWORD" },
    })

    const state = await signInAction(
      initialFormState,
      form({ email: "ana@exemplo.com", password: "errada" })
    )

    expect(state).toEqual({
      status: "error",
      message: "E-mail ou senha incorretos.",
      values: { email: "ana@exemplo.com" },
    })
  })

  it("leva para Minhas trilhas depois de entrar", async () => {
    auth.signIn.email.mockResolvedValue({ data: {}, error: null })

    await expect(
      signInAction(
        initialFormState,
        form({ email: "ana@exemplo.com", password: "certa123" })
      )
    ).rejects.toThrow("REDIRECT:/")
    expect(auth.signIn.email).toHaveBeenCalledWith({
      email: "ana@exemplo.com",
      password: "certa123",
    })
  })
})

describe("signUpAction", () => {
  it("cria a conta com nome, e-mail e senha", async () => {
    auth.signUp.email.mockResolvedValue({ data: {}, error: null })

    await expect(
      signUpAction(
        initialFormState,
        form({ name: "Ana", email: "ana@exemplo.com", password: "12345678" })
      )
    ).rejects.toThrow("REDIRECT:/")
    expect(auth.signUp.email).toHaveBeenCalledWith({
      name: "Ana",
      email: "ana@exemplo.com",
      password: "12345678",
    })
  })

  it("avisa quando o e-mail já tem conta", async () => {
    auth.signUp.email.mockResolvedValue({
      error: { status: 422, code: "USER_ALREADY_EXISTS" },
    })

    const state = await signUpAction(
      initialFormState,
      form({ name: "Ana", email: "ana@exemplo.com", password: "12345678" })
    )

    expect(state.message).toBe("Já existe uma conta com este e-mail.")
  })
})
