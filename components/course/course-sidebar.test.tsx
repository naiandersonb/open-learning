// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import type { TrailOutline } from "@/lib/trails/repository"

import { CourseSidebar } from "./course-sidebar"

vi.mock("next/navigation", () => ({
  usePathname: () => "/trilhas/t1/aulas/b",
}))
vi.mock("@/lib/trails/actions", () => ({
  createModuleAction: vi.fn(),
  renameModuleAction: vi.fn(),
  deleteModuleAction: vi.fn(),
  createLessonAction: vi.fn(),
  updateTrailAction: vi.fn(),
  deleteTrailAction: vi.fn(),
}))

const outline: TrailOutline = {
  id: "t1",
  title: "JavaScript",
  description: null,
  color: "neutral",
  modules: [
    {
      id: "m1",
      title: "Introdução",
      lessons: [{ id: "a", title: "Variáveis", completed: true }],
    },
    {
      id: "m2",
      title: "Objetos",
      lessons: [
        { id: "b", title: "Construtores", completed: false },
        { id: "c", title: "Classes", completed: false },
      ],
    },
  ],
}

describe("CourseSidebar", () => {
  it("mostra trilha, contagem e marca a aula atual", () => {
    render(<CourseSidebar outline={outline} />)

    expect(screen.getByRole("link", { name: "JavaScript" })).toHaveAttribute(
      "href",
      "/trilhas/t1"
    )
    expect(screen.getByText("2 módulos")).toBeInTheDocument()
    expect(screen.getByText("3 aulas")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Construtores" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    expect(screen.getByRole("link", { name: "Classes" })).not.toHaveAttribute(
      "aria-current"
    )
  })

  it("abre o módulo recolhido ao clicar no título", async () => {
    const user = userEvent.setup()
    render(<CourseSidebar outline={outline} />)

    const trigger = screen.getByRole("button", { name: /^Introdução/ })
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    await user.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByRole("link", { name: /^Variáveis/ })).toHaveAttribute(
      "href",
      "/trilhas/t1/aulas/a"
    )
  })

  it("abre o formulário de nova aula do módulo", async () => {
    const user = userEvent.setup()
    render(<CourseSidebar outline={outline} />)

    const objetos = screen
      .getByRole("button", { name: /^Objetos/ })
      .closest("[data-slot=collapsible]") as HTMLElement
    await user.click(within(objetos).getByRole("button", { name: "Nova aula" }))

    expect(
      await screen.findByRole("dialog", { name: "Nova aula" })
    ).toHaveTextContent("Em “Objetos”")
  })
})

describe("CourseSidebar: progresso", () => {
  it("mostra o percentual da trilha e a contagem por módulo", () => {
    render(<CourseSidebar outline={outline} />)

    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "33"
    )
    expect(screen.getByText("33% concluído")).toBeInTheDocument()
    expect(
      screen.getByRole("button", {
        name: "Introdução, 1 de 1 aulas concluídas",
      })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Objetos, 0 de 2 aulas concluídas" })
    ).toBeInTheDocument()
  })

  it("marca as aulas concluídas na lista", async () => {
    const user = userEvent.setup()
    render(<CourseSidebar outline={outline} />)

    await user.click(screen.getByRole("button", { name: /^Introdução/ }))

    expect(
      screen.getByRole("link", { name: "Variáveis (concluída)" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: "Construtores" })
    ).toBeInTheDocument()
  })
})
