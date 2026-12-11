// @vitest-environment jsdom
import { Editor } from "@tiptap/react"
import { afterEach, describe, expect, it } from "vitest"

import type { LessonDocument } from "@/lib/lessons/content"

import { lessonExtensions } from "./lesson-extensions"

let editor: Editor | undefined

function createEditor(content: LessonDocument) {
  editor = new Editor({
    extensions: lessonExtensions({ editable: false }),
    content,
  })
  return editor
}

afterEach(() => editor?.destroy())

describe("lessonExtensions", () => {
  it("gera âncoras nos títulos para o índice da aula", () => {
    const html = createEditor({
      type: "doc",
      content: [
        {
          type: "heading",
          attrs: { level: 2 },
          content: [{ type: "text", text: "Introdução" }],
        },
      ],
    }).getHTML()

    expect(html).toContain('<h2 id="introducao">Introdução</h2>')
  })

  it("incorpora vídeos do YouTube pelo domínio sem cookies", () => {
    const html = createEditor({
      type: "doc",
      content: [
        {
          type: "youtube",
          attrs: { src: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },
        },
      ],
    }).getHTML()

    expect(html).toContain("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ")
  })

  it("abre links externos em nova aba com rel seguro", () => {
    const html = createEditor({
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "MDN",
              marks: [
                {
                  type: "link",
                  attrs: { href: "https://developer.mozilla.org" },
                },
              ],
            },
          ],
        },
      ],
    }).getHTML()

    expect(html).toContain('href="https://developer.mozilla.org"')
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener noreferrer nofollow"')
  })

  it("descarta links com protocolo javascript:", () => {
    const html = createEditor({
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "clique",
              marks: [{ type: "link", attrs: { href: "javascript:alert(1)" } }],
            },
          ],
        },
      ],
    }).getHTML()

    expect(html).not.toContain("javascript:")
  })

  it("preserva a linguagem dos exemplos de código", () => {
    const json = createEditor({
      type: "doc",
      content: [
        {
          type: "codeBlock",
          attrs: { language: "typescript" },
          content: [{ type: "text", text: "const a = 1" }],
        },
      ],
    }).getJSON()

    expect(json.content?.[0]).toMatchObject({
      type: "codeBlock",
      attrs: { language: "typescript" },
    })
  })
})
