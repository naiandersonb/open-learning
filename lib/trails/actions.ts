"use server"

import { revalidatePath } from "next/cache"
import { notFound, redirect } from "next/navigation"

import { requireUser } from "@/lib/auth/session"
import { formValues, invalidFormState, type FormState } from "@/lib/form-state"
import type { LessonDocument } from "@/lib/lessons/content"

import * as repository from "./repository"
import {
  idSchema,
  lessonDocumentSchema,
  lessonTitleSchema,
  moduleInputSchema,
  trailInputSchema,
} from "./validation"

const SAVE_FAILED = "Não foi possível salvar. Tente de novo."

async function persist<T>(
  operation: () => Promise<T>,
  values: Record<string, string> = {}
): Promise<{ ok: true; result: T } | { ok: false; state: FormState }> {
  try {
    return { ok: true, result: await operation() }
  } catch (error) {
    console.error("Falha ao gravar no banco", error)
    return {
      ok: false,
      state: { status: "error", message: SAVE_FAILED, values },
    }
  }
}

function parseId(value: string) {
  const parsed = idSchema.safeParse(value)
  if (!parsed.success) notFound()
  return parsed.data
}

export async function createTrailAction(
  _previous: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await requireUser()
  const values = formValues(formData, ["title", "description", "color"])
  const parsed = trailInputSchema.safeParse(values)
  if (!parsed.success) return invalidFormState(parsed.error, values)

  const saved = await persist(
    () => repository.createTrail(user.id, parsed.data),
    values
  )
  if (!saved.ok) return saved.state

  revalidatePath("/")
  redirect(`/trilhas/${saved.result}`)
}

export async function updateTrailAction(
  trailId: string,
  _previous: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await requireUser()
  const id = parseId(trailId)
  const values = formValues(formData, ["title", "description", "color"])
  const parsed = trailInputSchema.safeParse(values)
  if (!parsed.success) return invalidFormState(parsed.error, values)

  const saved = await persist(
    () => repository.updateTrail(user.id, id, parsed.data),
    values
  )
  if (!saved.ok) return saved.state
  if (!saved.result) notFound()

  revalidatePath("/", "layout")
  return { status: "success", values }
}

export async function deleteTrailAction(trailId: string): Promise<FormState> {
  const user = await requireUser()
  const id = parseId(trailId)

  const deleted = await persist(() => repository.deleteTrail(user.id, id))
  if (!deleted.ok) return deleted.state

  revalidatePath("/", "layout")
  redirect("/")
}

export async function createModuleAction(
  trailId: string,
  _previous: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await requireUser()
  const id = parseId(trailId)
  const values = formValues(formData, ["title"])
  const parsed = moduleInputSchema.safeParse(values)
  if (!parsed.success) return invalidFormState(parsed.error, values)

  const saved = await persist(
    () => repository.createModule(user.id, id, parsed.data.title),
    values
  )
  if (!saved.ok) return saved.state
  if (!saved.result) notFound()

  revalidatePath(`/trilhas/${id}`, "layout")
  return { status: "success" }
}

export async function renameModuleAction(
  moduleId: string,
  _previous: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await requireUser()
  const id = parseId(moduleId)
  const values = formValues(formData, ["title"])
  const parsed = moduleInputSchema.safeParse(values)
  if (!parsed.success) return invalidFormState(parsed.error, values)

  const saved = await persist(
    () => repository.renameModule(user.id, id, parsed.data.title),
    values
  )
  if (!saved.ok) return saved.state
  if (!saved.result) notFound()

  revalidatePath(`/trilhas/${saved.result}`, "layout")
  return { status: "success", values }
}

export async function deleteModuleAction(moduleId: string): Promise<FormState> {
  const user = await requireUser()
  const id = parseId(moduleId)

  const deleted = await persist(() => repository.deleteModule(user.id, id))
  if (!deleted.ok) return deleted.state
  if (!deleted.result) notFound()

  revalidatePath(`/trilhas/${deleted.result}`, "layout")
  redirect(`/trilhas/${deleted.result}`)
}

export async function createLessonAction(
  moduleId: string,
  _previous: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await requireUser()
  const id = parseId(moduleId)
  const values = formValues(formData, ["title"])
  const parsed = lessonTitleSchema.safeParse(values)
  if (!parsed.success) return invalidFormState(parsed.error, values)

  const saved = await persist(
    () => repository.createLesson(user.id, id, parsed.data.title),
    values
  )
  if (!saved.ok) return saved.state
  if (!saved.result) notFound()

  const { trailId, lessonId } = saved.result
  revalidatePath(`/trilhas/${trailId}`, "layout")
  redirect(`/trilhas/${trailId}/aulas/${lessonId}/editar`)
}

export async function saveLessonAction(
  lessonId: string,
  input: { title: string; content: LessonDocument }
): Promise<FormState> {
  const user = await requireUser()
  const id = parseId(lessonId)
  const values = { title: input.title }

  const title = lessonTitleSchema.safeParse(values)
  if (!title.success) return invalidFormState(title.error, values)

  const content = lessonDocumentSchema.safeParse(input.content)
  if (!content.success) {
    return {
      status: "error",
      message: content.error.issues[0]?.message ?? SAVE_FAILED,
      values,
    }
  }

  const saved = await persist(
    () =>
      repository.updateLesson(user.id, id, {
        title: title.data.title,
        content: content.data,
      }),
    values
  )
  if (!saved.ok) return saved.state
  if (!saved.result) notFound()

  revalidatePath(`/trilhas/${saved.result}`, "layout")
  return { status: "success", message: "Aula salva.", values }
}

export async function deleteLessonAction(lessonId: string): Promise<FormState> {
  const user = await requireUser()
  const id = parseId(lessonId)

  const deleted = await persist(() => repository.deleteLesson(user.id, id))
  if (!deleted.ok) return deleted.state
  if (!deleted.result) notFound()

  revalidatePath(`/trilhas/${deleted.result}`, "layout")
  redirect(`/trilhas/${deleted.result}`)
}

export async function setLessonCompletedAction(
  lessonId: string,
  completed: boolean
): Promise<FormState> {
  const user = await requireUser()
  const id = parseId(lessonId)

  const saved = await persist(() =>
    repository.setLessonCompleted(user.id, id, completed === true)
  )
  if (!saved.ok) return saved.state
  if (!saved.result) notFound()

  revalidatePath("/")
  revalidatePath(`/trilhas/${saved.result}`, "layout")
  return { status: "success" }
}
