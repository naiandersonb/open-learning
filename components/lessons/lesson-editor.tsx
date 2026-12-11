"use client"

import { EditorContent, useEditor } from "@tiptap/react"
import Link from "next/link"
import { useCallback, useEffect, useState, useTransition } from "react"

import { FormField } from "@/components/form-field"
import { FormMessage } from "@/components/form-message"
import { Button, buttonVariants } from "@/components/ui/button"
import { initialFormState, type FormState } from "@/lib/form-state"
import { emptyLessonDocument, type LessonDocument } from "@/lib/lessons/content"
import { saveLessonAction } from "@/lib/trails/actions"

import { EditorToolbar } from "./editor-toolbar"
import { lessonExtensions } from "./lesson-extensions"

type LessonEditorProps = {
  lesson: { id: string; title: string; content: LessonDocument | null }
  viewHref: string
}

export function LessonEditor({ lesson, viewHref }: LessonEditorProps) {
  const [title, setTitle] = useState(lesson.title)
  const [dirty, setDirty] = useState(false)
  const [state, setState] = useState<FormState>(initialFormState)
  const [isSaving, startSaving] = useTransition()

  const editor = useEditor({
    extensions: lessonExtensions({ editable: true }),
    content: lesson.content ?? emptyLessonDocument,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "lesson-content min-h-[24rem] px-1 py-6 outline-none",
        "aria-label": "Conteúdo da aula",
      },
    },
    onUpdate: () => setDirty(true),
  })

  const save = useCallback(() => {
    if (!editor) return
    startSaving(async () => {
      const result = await saveLessonAction(lesson.id, {
        title,
        content: editor.getJSON() as LessonDocument,
      })
      setState(result)
      if (result.status === "success") setDirty(false)
    })
  }, [editor, lesson.id, title])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault()
        save()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [save])

  useEffect(() => {
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [dirty])

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-64 flex-1">
          <FormField
            label="Título da aula"
            name="title"
            value={title}
            maxLength={120}
            className="h-14 font-heading text-3xl font-medium tracking-tight md:text-3xl"
            onChange={(event) => {
              setTitle(event.target.value)
              setDirty(true)
            }}
            error={state.fieldErrors?.title}
          />
        </div>
        <div className="flex items-center gap-2">
          <span
            className="font-mono text-xs text-muted-foreground"
            aria-live="polite"
          >
            {dirty ? "Alterações não salvas" : ""}
          </span>
          <Link
            href={viewHref}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Ver aula
          </Link>
          <Button size="sm" onClick={save} disabled={!editor || isSaving}>
            {isSaving ? "Salvando…" : "Salvar"}
          </Button>
        </div>
      </div>
      <FormMessage state={state} />
      <div className="border border-foreground/80 bg-card">
        {editor ? (
          <>
            <EditorToolbar editor={editor} />
            <div className="px-4 sm:px-8">
              <EditorContent editor={editor} />
            </div>
          </>
        ) : (
          <p className="p-8 text-sm text-muted-foreground" aria-busy="true">
            Carregando editor…
          </p>
        )}
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        Dica: cole um link do YouTube ou de qualquer página direto no texto.
        Ctrl+S salva.
      </p>
    </div>
  )
}
