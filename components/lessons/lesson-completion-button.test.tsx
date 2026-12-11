// @vitest-environment jsdom
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { LessonCompletionButton } from "./lesson-completion-button"

const actions = vi.hoisted(() => ({ setLessonCompletedAction: vi.fn() }))

vi.mock("@/lib/trails/actions", () => actions)

describe("LessonCompletionButton", () => {
  it("marca a aula como concluída", async () => {
    actions.setLessonCompletedAction.mockResolvedValue({ status: "success" })
    const user = userEvent.setup()
    render(<LessonCompletionButton lessonId="l1" completed={false} />)

    const button = screen.getByRole("button", { name: "Marcar como concluída" })
    expect(button).toHaveAttribute("aria-pressed", "false")
    await user.click(button)

    expect(actions.setLessonCompletedAction).toHaveBeenCalledWith("l1", true)
  })

  it("permite desmarcar uma aula concluída", async () => {
    actions.setLessonCompletedAction.mockResolvedValue({ status: "success" })
    const user = userEvent.setup()
    render(<LessonCompletionButton lessonId="l1" completed />)

    const button = screen.getByRole("button", { name: "Aula concluída" })
    expect(button).toHaveAttribute("aria-pressed", "true")
    await user.click(button)

    expect(actions.setLessonCompletedAction).toHaveBeenCalledWith("l1", false)
  })

  it("mostra o erro e volta ao estado salvo quando a gravação falha", async () => {
    actions.setLessonCompletedAction.mockResolvedValue({
      status: "error",
      message: "Não foi possível salvar. Tente de novo.",
    })
    const user = userEvent.setup()
    render(<LessonCompletionButton lessonId="l1" completed={false} />)

    await user.click(
      screen.getByRole("button", { name: "Marcar como concluída" })
    )

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Não foi possível salvar."
    )
    expect(
      screen.getByRole("button", { name: "Marcar como concluída" })
    ).toBeInTheDocument()
  })
})
