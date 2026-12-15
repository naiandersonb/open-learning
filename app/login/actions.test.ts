import { describe, expect, it, vi } from "vitest"

import { initialFormState } from "@/lib/form-state"

const auth = vi.hoisted(() => ({
  signIn: { email: vi.fn(), social: vi.fn() },
  signUp: { email: vi.fn() },
  signOut: vi.fn(),
}))

const startGoogleLink = vi.hoisted(() => vi.fn())

vi.mock("@/lib/auth/server", () => ({ auth }))
vi.mock("@/lib/auth/link-google", () => ({ startGoogleLink }))
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ origin: "https://feynly.test" }),
}))
vi.mock("next/navigation", () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`)
  }),
}))

const { signInAction, signInWithGoogleAction, signUpAction } =
  await import("./actions")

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

  describe("conectando o Google", () => {
    const credentials = {
      email: "ana@exemplo.com",
      password: "certa123",
      linkGoogle: "true",
    }

    it("segue para o Google depois de entrar com a senha", async () => {
      auth.signIn.email.mockResolvedValue({ data: {}, error: null })
      startGoogleLink.mockResolvedValue("https://neon.test/link")

      await expect(
        signInAction(initialFormState, form(credentials))
      ).rejects.toThrow("REDIRECT:https://neon.test/link")
      expect(startGoogleLink).toHaveBeenCalledWith(
        "https://feynly.test",
        "ana@exemplo.com"
      )
    })

    it("não conecta quando a senha está errada", async () => {
      startGoogleLink.mockClear()
      auth.signIn.email.mockResolvedValue({ error: { status: 401 } })

      const state = await signInAction(initialFormState, form(credentials))

      expect(state.status).toBe("error")
      expect(startGoogleLink).not.toHaveBeenCalled()
    })

    it("entra no app mesmo se a conexão não começar", async () => {
      auth.signIn.email.mockResolvedValue({ data: {}, error: null })
      startGoogleLink.mockResolvedValue(null)

      await expect(
        signInAction(initialFormState, form(credentials))
      ).rejects.toThrow(/^REDIRECT:\/$/)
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

describe("signInWithGoogleAction", () => {
  it("leva ao Google com os retornos no endereço do app", async () => {
    auth.signIn.social.mockResolvedValue({
      data: { url: "https://neon.test/init" },
      error: null,
    })

    await expect(signInWithGoogleAction()).rejects.toThrow(
      "REDIRECT:https://neon.test/init"
    )
    expect(auth.signIn.social).toHaveBeenCalledWith({
      provider: "google",
      callbackURL: "https://feynly.test/",
      errorCallbackURL: "https://feynly.test/login",
    })
  })

  it("mostra mensagem quando o Neon Auth recusa", async () => {
    auth.signIn.social.mockResolvedValue({
      data: null,
      error: { status: 400, code: "PROVIDER_NOT_SUPPORTED" },
    })

    expect(await signInWithGoogleAction()).toEqual({
      status: "error",
      message: "Não foi possível entrar agora. Tente de novo.",
    })
  })
})
