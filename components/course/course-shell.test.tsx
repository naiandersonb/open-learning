// @vitest-environment jsdom
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { CourseShell } from "./course-shell"

let pathname = "/trilhas/t1"
vi.mock("next/navigation", () => ({ usePathname: () => pathname }))

const shell = () => <CourseShell sidebar={<p>Módulos</p>}>Aula</CourseShell>

// O jsdom não aplica os breakpoints: o botão do drawer vem antes do da barra fixa.
const toggles = () =>
  screen.getAllByRole("button", {
    name: "Mostrar ou ocultar o conteúdo da trilha",
  })

beforeEach(() => {
  pathname = "/trilhas/t1"
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
})

describe("CourseShell", () => {
  it("abre o drawer e fecha com Esc", async () => {
    const user = userEvent.setup()
    render(shell())

    await user.click(toggles()[0])
    expect(
      await screen.findByRole("dialog", { name: "Conteúdo da trilha" })
    ).toHaveTextContent("Módulos")

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("fecha o drawer ao navegar para outra aula", async () => {
    const user = userEvent.setup()
    const { rerender } = render(shell())
    await user.click(toggles()[0])
    await screen.findByRole("dialog")

    pathname = "/trilhas/t1/aulas/b"
    rerender(shell())

    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  })

  it("recolhe a barra lateral e a tira do foco", async () => {
    const user = userEvent.setup()
    render(shell())
    const sidebar = document.getElementById("course-sidebar")

    await user.click(toggles()[1])

    expect(toggles()[1]).toHaveAttribute("aria-expanded", "false")
    expect(sidebar).toHaveAttribute("inert")
  })
})
