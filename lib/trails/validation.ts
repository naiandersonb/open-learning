import { z } from "zod"

import { findUnsafeUrls, type LessonDocument } from "@/lib/lessons/content"

import { TRAIL_COLORS } from "./colors"

const MAX_DOCUMENT_BYTES = 500_000

const title = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `Informe o título ${label}.`)
    .max(120, "Use no máximo 120 caracteres.")

export const idSchema = z.uuid()

export const trailInputSchema = z.object({
  title: title("da trilha"),
  description: z
    .string()
    .trim()
    .max(500, "Use no máximo 500 caracteres.")
    .transform((value) => value || null),
  color: z.enum(TRAIL_COLORS, "Escolha uma das cores da lista."),
})

export const moduleInputSchema = z.object({
  title: title("do módulo"),
})

export const lessonTitleSchema = z.object({
  title: title("da aula"),
})

export const lessonDocumentSchema = z
  .looseObject({
    type: z.literal("doc"),
    content: z.array(z.looseObject({ type: z.string() })).optional(),
  })
  .refine(
    (document) => JSON.stringify(document).length <= MAX_DOCUMENT_BYTES,
    "O conteúdo da aula está grande demais."
  )
  .refine(
    (document) => findUnsafeUrls(document as LessonDocument).length === 0,
    "Há links ou vídeos com endereço inválido. Use URLs http(s) e vídeos do YouTube."
  )
  .transform((document) => document as LessonDocument)

export type TrailInput = z.infer<typeof trailInputSchema>
