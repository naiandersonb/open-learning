"use server"

import { redirect } from "next/navigation"

import { describeAuthFailure } from "@/lib/auth/errors"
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

export async function signOutAction() {
  await auth.signOut()
  redirect("/login")
}
