// @vitest-environment jsdom
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { LoginForm } from "./login-form"

const actions = vi.hoisted(() => ({
  signInAction: vi.fn(),
  signInWithGoogleAction: vi.fn(),
  signUpAction: vi.fn(),
  signOutAction: vi.fn(),
}))

vi.mock("./actions", () => actions)

describe("LoginForm", () => {
  it("tem campos rotulados e botão Entrar", () => {
    render(<LoginForm />)

    expect(screen.getByRole("heading", { name: "Entrar" })).toBeInTheDocument()
    expect(screen.getByLabelText("E-mail")).toHaveAttribute("type", "email")
    expect(screen.getByLabelText("Senha")).toHaveAttribute("type", "password")
    expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument()
  })

  it("mostra erros devolvidos pela ação e mantém o e-mail", async () => {
    actions.signInAction.mockResolvedValue({
      status: "error",
      message: "E-mail ou senha incorretos.",
      values: { email: "ana@exemplo.com" },
    })
    const user = userEvent.setup()
    render(<LoginForm />)

    await user.type(screen.getByLabelText("E-mail"), "ana@exemplo.com")
    await user.type(screen.getByLabelText("Senha"), "errada")
    await user.click(screen.getByRole("button", { name: "Entrar" }))

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "E-mail ou senha incorretos."
    )
    expect(screen.getByLabelText("E-mail")).toHaveValue("ana@exemplo.com")
  })

  it("liga o erro do campo ao input", async () => {
    actions.signInAction.mockResolvedValue({
      status: "error",
      fieldErrors: { email: "Informe um e-mail válido." },
      values: { email: "" },
    })
    const user = userEvent.setup()
    render(<LoginForm />)

    await user.click(screen.getByRole("button", { name: "Entrar" }))

    const email = await screen.findByLabelText("E-mail")
    expect(
      await screen.findByText("Informe um e-mail válido.")
    ).toBeInTheDocument()
    expect(email).toHaveAttribute("aria-invalid", "true")
    expect(email).toHaveAccessibleDescription("Informe um e-mail válido.")
  })

  it("alterna para criar conta", async () => {
    const user = userEvent.setup()
    render(<LoginForm />)

    await user.click(screen.getByRole("button", { name: "Criar conta" }))

    expect(
      screen.getByRole("heading", { name: "Criar conta" })
    ).toBeInTheDocument()
    expect(screen.getByLabelText("Nome")).toBeInTheDocument()
  })

  it("oferece o Google ao entrar e ao criar conta", async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    const google = { name: "Continuar com Google" }

    expect(screen.getByRole("button", google)).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Criar conta" }))
    expect(screen.getByRole("button", google)).toBeInTheDocument()
  })

  it("mostra o erro devolvido pelo Google", () => {
    render(<LoginForm googleError="O login com o Google foi cancelado." />)

    expect(screen.getByRole("alert")).toHaveTextContent(
      "O login com o Google foi cancelado."
    )
  })

  it("pede a senha para conectar o Google a uma conta existente", async () => {
    actions.signInAction.mockResolvedValue({ status: "idle" })
    const user = userEvent.setup()
    render(<LoginForm linkGoogle />)

    expect(screen.getByRole("status")).toHaveTextContent(
      "Entre com sua senha para conectar o Google"
    )
    await user.click(
      screen.getByRole("button", { name: "Entrar e conectar o Google" })
    )

    const formData: FormData = actions.signInAction.mock.lastCall?.[1]
    expect(formData.get("linkGoogle")).toBe("true")
  })
})
