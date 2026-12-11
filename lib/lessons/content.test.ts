import { describe, expect, it } from "vitest"

import {
  emptyLessonDocument,
  extractHeadings,
  findUnsafeUrls,
  isLessonDocumentEmpty,
  slugify,
  type LessonDocument,
} from "./content"

const heading = (level: number, text: string) => ({
  type: "heading",
  attrs: { level },
  content: [{ type: "text", text }],
})

const paragraphWithLink = (href: string) => ({
  type: "paragraph",
  content: [
    { type: "text", text: "veja", marks: [{ type: "link", attrs: { href } }] },
  ],
})

describe("slugify", () => {
  it("remove acentos, pontuação e espaços repetidos", () => {
    expect(slugify("  Introdução às Funções!  ")).toBe("introducao-as-funcoes")
    expect(slugify("Objetos -- como máquinas")).toBe("objetos-como-maquinas")
  })
})

describe("extractHeadings", () => {
  it("lista títulos de nível 2 e 3 na ordem do documento", () => {
    const document: LessonDocument = {
      type: "doc",
      content: [
        heading(2, "Introdução"),
        { type: "paragraph", content: [{ type: "text", text: "texto" }] },
        heading(3, "Visão geral"),
        heading(4, "Detalhe ignorado"),
        heading(2, "   "),
      ],
    }

    expect(extractHeadings(document)).toEqual([
      { id: "introducao", text: "Introdução", level: 2 },
      { id: "visao-geral", text: "Visão geral", level: 3 },
    ])
  })

  it("devolve lista vazia sem documento", () => {
    expect(extractHeadings(null)).toEqual([])
  })
})

describe("findUnsafeUrls", () => {
  it("aceita links http(s) e vídeos do YouTube", () => {
    const document: LessonDocument = {
      type: "doc",
      content: [
        paragraphWithLink("https://developer.mozilla.org"),
        {
          type: "youtube",
          attrs: { src: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
        },
      ],
    }

    expect(findUnsafeUrls(document)).toEqual([])
  })

  it("aponta links com protocolo perigoso e vídeos fora do YouTube", () => {
    const document: LessonDocument = {
      type: "doc",
      content: [
        paragraphWithLink("javascript:alert(1)"),
        { type: "youtube", attrs: { src: "https://evil.example.com/video" } },
      ],
    }

    expect(findUnsafeUrls(document)).toEqual([
      "javascript:alert(1)",
      "https://evil.example.com/video",
    ])
  })
})

describe("isLessonDocumentEmpty", () => {
  it("considera vazio o documento inicial e parágrafos em branco", () => {
    expect(isLessonDocumentEmpty(null)).toBe(true)
    expect(isLessonDocumentEmpty(emptyLessonDocument)).toBe(true)
    expect(
      isLessonDocumentEmpty({
        type: "doc",
        content: [
          { type: "paragraph", content: [{ type: "text", text: "  " }] },
        ],
      })
    ).toBe(true)
  })

  it("não considera vazio um documento com vídeo ou texto", () => {
    expect(
      isLessonDocumentEmpty({
        type: "doc",
        content: [{ type: "youtube", attrs: {} }],
      })
    ).toBe(false)
    expect(
      isLessonDocumentEmpty({ type: "doc", content: [heading(2, "Oi")] })
    ).toBe(false)
  })
})
