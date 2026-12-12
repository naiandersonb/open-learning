import { describe, expect, it } from "vitest"

import {
  lessonDocumentSchema,
  lessonTitleSchema,
  moduleInputSchema,
  trailInputSchema,
} from "./validation"

describe("trailInputSchema", () => {
  it("apara o título e transforma descrição vazia em null", () => {
    expect(
      trailInputSchema.parse({
        title: "  TypeScript  ",
        description: "   ",
        color: "sky",
      })
    ).toEqual({
      title: "TypeScript",
      description: null,
      color: "sky",
    })
  })

  it("exige título", () => {
    const result = trailInputSchema.safeParse({
      title: " ",
      description: "",
      color: "sky",
    })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe("Informe o título da trilha.")
  })

  it("limita título a 120 e descrição a 500 caracteres", () => {
    expect(
      trailInputSchema.safeParse({
        title: "a".repeat(121),
        description: "",
        color: "sky",
      }).success
    ).toBe(false)
    expect(
      trailInputSchema.safeParse({
        title: "ok",
        description: "a".repeat(501),
        color: "sky",
      }).success
    ).toBe(false)
  })

  it("recusa cor fora da lista", () => {
    const result = trailInputSchema.safeParse({
      title: "Go",
      description: "",
      color: "#ff0000",
    })
    expect(result.error?.issues[0]).toMatchObject({
      path: ["color"],
      message: "Escolha uma das cores da lista.",
    })
  })
})

describe("títulos de módulo e aula", () => {
  it("usam mensagens próprias", () => {
    expect(
      moduleInputSchema.safeParse({ title: "" }).error?.issues[0]?.message
    ).toBe("Informe o título do módulo.")
    expect(
      lessonTitleSchema.safeParse({ title: "" }).error?.issues[0]?.message
    ).toBe("Informe o título da aula.")
  })
})

describe("lessonDocumentSchema", () => {
  it("aceita documento Tiptap válido", () => {
    const document = {
      type: "doc",
      content: [{ type: "paragraph", content: [{ type: "text", text: "Oi" }] }],
    }
    expect(lessonDocumentSchema.parse(document)).toEqual(document)
  })

  it("recusa o que não é documento", () => {
    expect(lessonDocumentSchema.safeParse({ type: "paragraph" }).success).toBe(
      false
    )
    expect(lessonDocumentSchema.safeParse("texto").success).toBe(false)
  })

  it("recusa links inseguros", () => {
    const document = {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "x",
              marks: [{ type: "link", attrs: { href: "javascript:alert(1)" } }],
            },
          ],
        },
      ],
    }
    expect(lessonDocumentSchema.safeParse(document).success).toBe(false)
  })

  it("recusa documentos grandes demais", () => {
    const document = {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [{ type: "text", text: "a".repeat(500_001) }],
        },
      ],
    }
    expect(lessonDocumentSchema.safeParse(document).success).toBe(false)
  })
})
