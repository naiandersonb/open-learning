// @vitest-environment jsdom
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LessonToc } from "./lesson-toc"

describe("LessonToc", () => {
  it("não renderiza nada sem títulos", () => {
    const { container } = render(<LessonToc headings={[]} />)
    expect(container).toBeEmptyDOMElement()
  })

  it("liga cada item à âncora do título", () => {
    render(
      <LessonToc
        headings={[
          { id: "introducao", text: "Introdução", level: 2 },
          { id: "objetos", text: "Objetos", level: 3 },
        ]}
      />
    )

    expect(
      screen.getByRole("navigation", { name: "Conteúdo da aula" })
    ).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Introdução" })).toHaveAttribute(
      "href",
      "#introducao"
    )
    expect(screen.getByRole("link", { name: "Objetos" })).toHaveAttribute(
      "href",
      "#objetos"
    )
  })
})
