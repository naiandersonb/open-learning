"use client"

import { EditorContent, useEditor } from "@tiptap/react"

import type { LessonDocument } from "@/lib/lessons/content"

import { lessonExtensions } from "./lesson-extensions"

export function LessonViewer({ content }: { content: LessonDocument }) {
  const editor = useEditor({
    extensions: lessonExtensions({ editable: false }),
    content,
    editable: false,
    immediatelyRender: false,
  })

  return <EditorContent editor={editor} className="lesson-content" />
}
