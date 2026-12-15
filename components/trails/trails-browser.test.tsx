// @vitest-environment jsdom
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { createTrailAction } from "@/lib/trails/actions"
import type { TrailSummary } from "@/lib/trails/repository"

import { TrailsBrowser } from "./trails-browser"

vi.mock("@/lib/trails/actions", () => ({
  createTrailAction: vi.fn(),
  updateTrailAction: vi.fn(),
  deleteTrailAction: vi.fn(),
}))

const trail = (
  id: string,
  title: string,
  description: string | null = null,
  completedLessonCount = 0
): TrailSummary => ({
  id,
  title,
  description,
  color: "sky",
  modules: [0, 2].map((firstLesson) => ({
    lessons: [firstLesson, firstLesson + 1].map((lesson) => ({
      completed: lesson < completedLessonCount,
    })),
  })),
})

// O card repete o texto dentro do líquido; a cópia fica fora da leitura de tela.
const ignoreSubmerged = { ignore: "[aria-hidden] *" }

beforeEach(() => {
  // O jsdom não implementa matchMedia. Movimento reduzido deixa o líquido parado.
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: true, query }))
})

describe("TrailsBrowser", () => {
  it("mostra estado vazio com ação para criar a primeira trilha", () => {
    render(<TrailsBrowser trails={[]} />)

    expect(
      screen.getByRole("heading", { name: "Nenhuma trilha ainda" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /criar primeira trilha/i })
    ).toBeInTheDocument()
  })

  it("lista as trilhas com contagem de módulos e aulas", () => {
    render(<TrailsBrowser trails={[trail("1", "React"), trail("2", "Go")]} />)

    expect(screen.getByRole("link", { name: "React" })).toHaveAttribute(
      "href",
      "/trilhas/1"
    )
    expect(screen.getAllByText("2 módulos", ignoreSubmerged)).toHaveLength(2)
    expect(screen.getAllByText("0 de 4 aulas", ignoreSubmerged)).toHaveLength(2)
    expect(
      screen.getByRole("button", { name: /nova trilha/i })
    ).toBeInTheDocument()
  })

  it("mostra o progresso de cada trilha", () => {
    render(<TrailsBrowser trails={[trail("1", "React", null, 3)]} />)

    expect(screen.getByText("75", ignoreSubmerged)).toBeInTheDocument()
    expect(
      screen.getByText("3 de 4 aulas", ignoreSubmerged)
    ).toBeInTheDocument()
  })

  it("filtra pela busca e avisa quando nada é encontrado", async () => {
    const user = userEvent.setup()
    render(
      <TrailsBrowser
        trails={[trail("1", "React", "hooks"), trail("2", "Go")]}
      />
    )

    const search = screen.getByRole("searchbox", {
      name: "Buscar nas minhas trilhas",
    })
    await user.type(search, "hooks")
    expect(screen.queryByRole("link", { name: "Go" })).not.toBeInTheDocument()
    expect(screen.getByRole("link", { name: "React" })).toBeInTheDocument()

    await user.clear(search)
    await user.type(search, "rust")
    expect(screen.getByRole("status")).toHaveTextContent(
      "Nenhuma trilha encontrada para “rust”."
    )
  })

  it("abre o formulário de nova trilha", async () => {
    const user = userEvent.setup()
    render(<TrailsBrowser trails={[trail("1", "React")]} />)

    await user.click(screen.getByRole("button", { name: /nova trilha/i }))

    expect(
      await screen.findByRole("dialog", { name: "Nova trilha" })
    ).toBeInTheDocument()
    expect(screen.getByLabelText("Título da trilha")).toHaveFocus()
    expect(screen.getByLabelText("Descrição (opcional)")).toBeInTheDocument()
  })

  it("envia a cor escolhida e começa com a cor padrão", async () => {
    vi.mocked(createTrailAction).mockResolvedValue({ status: "success" })
    const user = userEvent.setup()
    render(<TrailsBrowser trails={[trail("1", "React")]} />)

    await user.click(screen.getByRole("button", { name: /nova trilha/i }))
    expect(await screen.findByRole("radio", { name: "Neutro" })).toBeChecked()

    await user.type(screen.getByLabelText("Título da trilha"), "Go")
    await user.click(screen.getByRole("radio", { name: "Violeta" }))
    await user.click(screen.getByRole("button", { name: "Criar trilha" }))

    const formData = vi.mocked(createTrailAction).mock.lastCall?.[1]
    expect(formData?.get("color")).toBe("violet")
  })

  it("abre a edição com a cor atual da trilha", async () => {
    const user = userEvent.setup()
    render(<TrailsBrowser trails={[trail("1", "React")]} />)

    await user.click(
      screen.getByRole("button", { name: "Ações da trilha React" })
    )
    await user.click(await screen.findByRole("menuitem", { name: "Editar" }))

    expect(await screen.findByRole("radio", { name: "Celeste" })).toBeChecked()
  })
})
