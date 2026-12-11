import { isHttpUrl, isYoutubeUrl } from "./urls"

export type LessonMark = {
  type: string
  attrs?: Record<string, unknown>
}

export type LessonNode = {
  type: string
  attrs?: Record<string, unknown>
  content?: LessonNode[]
  marks?: LessonMark[]
  text?: string
}

export type LessonDocument = LessonNode & { type: "doc" }

export type LessonHeading = {
  id: string
  text: string
  level: 2 | 3
}

export const emptyLessonDocument: LessonDocument = {
  type: "doc",
  content: [{ type: "paragraph" }],
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, "-")
    .replace(/^-|-$/g, "")
}

export function nodeText(node: LessonNode): string {
  if (node.text) return node.text
  return (node.content ?? []).map(nodeText).join("")
}

function walk(node: LessonNode, visit: (node: LessonNode) => void) {
  visit(node)
  node.content?.forEach((child) => walk(child, visit))
}

export function extractHeadings(
  document: LessonDocument | null
): LessonHeading[] {
  if (!document) return []

  const headings: LessonHeading[] = []
  walk(document, (node) => {
    const level = node.attrs?.level
    if (node.type !== "heading" || (level !== 2 && level !== 3)) return

    const text = nodeText(node).trim()
    if (text) headings.push({ id: slugify(text), text, level })
  })
  return headings
}

export function findUnsafeUrls(document: LessonDocument): string[] {
  const unsafe: string[] = []
  walk(document, (node) => {
    if (node.type === "youtube") {
      const src = String(node.attrs?.src ?? "")
      if (!isYoutubeUrl(src)) unsafe.push(src)
    }
    node.marks?.forEach((mark) => {
      if (mark.type !== "link") return
      const href = String(mark.attrs?.href ?? "")
      if (!isHttpUrl(href)) unsafe.push(href)
    })
  })
  return unsafe
}

export function isLessonDocumentEmpty(
  document: LessonDocument | null
): boolean {
  if (!document?.content?.length) return true
  return document.content.every(
    (node) => node.type === "paragraph" && !nodeText(node).trim()
  )
}
