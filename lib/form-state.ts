import type { z } from "zod"

export type FormState = {
  status: "idle" | "error" | "success"
  message?: string
  fieldErrors?: Record<string, string>
  values?: Record<string, string>
}

export const initialFormState: FormState = { status: "idle" }

export function formValues(
  formData: FormData,
  fields: readonly string[]
): Record<string, string> {
  return Object.fromEntries(
    fields.map((field) => [field, String(formData.get(field) ?? "")])
  )
}

export function invalidFormState(
  error: z.ZodError,
  values: Record<string, string>
): FormState {
  const fieldErrors: Record<string, string> = {}
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "form")
    fieldErrors[field] ??= issue.message
  }
  return { status: "error", fieldErrors, values }
}
