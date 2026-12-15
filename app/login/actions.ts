"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { describeAuthFailure } from "@/lib/auth/errors"
import { startGoogleLink } from "@/lib/auth/link-google"
import { auth } from "@/lib/auth/server"
import { signInSchema, signUpSchema } from "@/lib/auth/validation"
import { formValues, invalidFormState, type FormState } from "@/lib/form-state"

export async function signInAction(
  _previous: FormState,
  formData: FormData
): Promise<FormState> {
  const values = formValues(formData, ["email", "password"])
  const parsed = signInSchema.safeParse(values)
  const safeValues = { email: values.email }
  if (!parsed.success) return invalidFormState(parsed.error, safeValues)

  const { error } = await auth.signIn.email(parsed.data)
  if (error) {
    return {
      status: "error",
      message: describeAuthFailure(error),
      values: safeValues,
    }
  }

  if (formData.has("linkGoogle")) {
    const origin = (await headers()).get("origin")
    const googleUrl =
      origin && (await startGoogleLink(origin, parsed.data.email))
    // Sem a URL, a pessoa já entrou com a senha: segue para o app.
    if (googleUrl) redirect(googleUrl)
  }

  redirect("/")
}

export async function signUpAction(
  _previous: FormState,
  formData: FormData
): Promise<FormState> {
  const values = formValues(formData, ["name", "email", "password"])
  const parsed = signUpSchema.safeParse(values)
  const safeValues = { name: values.name, email: values.email }
  if (!parsed.success) return invalidFormState(parsed.error, safeValues)

  const { error } = await auth.signUp.email(parsed.data)
  if (error) {
    return {
      status: "error",
      message: describeAuthFailure(error),
      values: safeValues,
    }
  }

  redirect("/")
}

export async function signInWithGoogleAction(): Promise<FormState> {
  // O Neon Auth fica em outro domínio: os retornos precisam ser absolutos.
  const origin = (await headers()).get("origin") ?? undefined

  const { data, error } = await auth.signIn.social({
    provider: "google",
    // O proxy troca o código do retorno pela sessão, mas não roda em /login.
    callbackURL: new URL("/", origin).href,
    errorCallbackURL: new URL("/login", origin).href,
  })
  if (error || !data.url) {
    return { status: "error", message: describeAuthFailure(error ?? {}) }
  }

  redirect(data.url)
}

export async function signOutAction() {
  await auth.signOut()
  redirect("/login")
}
