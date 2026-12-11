// @vitest-environment jsdom
import { act, render } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { ThemeProvider } from "./theme-provider"

describe("ThemeProvider", () => {
  const errors: unknown[] = []
  const collectError = (event: ErrorEvent) => {
    event.preventDefault()
    errors.push(event.error)
  }

  beforeEach(() => {
    errors.length = 0
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
      addListener: vi.fn(),
      removeListener: vi.fn(),
    })
    window.addEventListener("error", collectError)
  })

  afterEach(() => {
    window.removeEventListener("error", collectError)
    document.documentElement.className = ""
  })

  it("ignora keydown sem tecla, como o disparado pelo preenchimento automático", () => {
    render(<ThemeProvider>conteúdo</ThemeProvider>)

    window.dispatchEvent(new Event("keydown"))

    expect(errors).toEqual([])
  })

  it("alterna o tema com a tecla D", () => {
    render(<ThemeProvider defaultTheme="light">conteúdo</ThemeProvider>)

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "d" }))
    })

    expect(document.documentElement).toHaveClass("dark")
  })
})
