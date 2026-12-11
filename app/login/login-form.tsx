"use client"

import { useActionState, useState } from "react"

import { FormField } from "@/components/form-field"
import { FormMessage } from "@/components/form-message"
import { Button } from "@/components/ui/button"
import { initialFormState } from "@/lib/form-state"

import { signInAction, signUpAction } from "./actions"

type Mode = "sign-in" | "sign-up"

export function LoginForm() {
  const [mode, setMode] = useState<Mode>("sign-in")

  return mode === "sign-in" ? (
    <SignInForm onSwitch={() => setMode("sign-up")} />
  ) : (
    <SignUpForm onSwitch={() => setMode("sign-in")} />
  )
}

function SignInForm({ onSwitch }: { onSwitch: () => void }) {
  const [state, formAction, isPending] = useActionState(
    signInAction,
    initialFormState
  )

  return (
    <form action={formAction} noValidate className="grid gap-6">
      <div className="grid gap-1">
        <h1 className="font-heading text-5xl leading-tight font-medium tracking-[-0.04em]">
          Entrar
        </h1>
        <p className="font-heading text-3xl leading-tight font-medium tracking-[-0.03em] text-soft-foreground">
          Acesse suas trilhas de estudo.
        </p>
      </div>
      <FormField
        label="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.fieldErrors?.email}
      />
      <FormField
        label="Senha"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        error={state.fieldErrors?.password}
      />
      <FormMessage state={state} />
      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? "Entrando…" : "Entrar"}
      </Button>
      <p className="border-t pt-5 text-sm text-muted-foreground">
        Ainda não tem conta?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="font-medium text-foreground underline decoration-(--link-underline) underline-offset-4 hover:text-muted-foreground"
        >
          Criar conta
        </button>
      </p>
    </form>
  )
}

function SignUpForm({ onSwitch }: { onSwitch: () => void }) {
  const [state, formAction, isPending] = useActionState(
    signUpAction,
    initialFormState
  )

  return (
    <form action={formAction} noValidate className="grid gap-6">
      <div className="grid gap-1">
        <h1 className="font-heading text-5xl leading-tight font-medium tracking-[-0.04em]">
          Criar conta
        </h1>
        <p className="font-heading text-3xl leading-tight font-medium tracking-[-0.03em] text-soft-foreground">
          Seu espaço pessoal de estudos.
        </p>
      </div>
      <FormField
        label="Nome"
        name="name"
        autoComplete="name"
        required
        defaultValue={state.values?.name}
        error={state.fieldErrors?.name}
      />
      <FormField
        label="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.fieldErrors?.email}
      />
      <FormField
        label="Senha"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        hint="Pelo menos 8 caracteres."
        error={state.fieldErrors?.password}
      />
      <FormMessage state={state} />
      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? "Criando conta…" : "Criar conta"}
      </Button>
      <p className="border-t pt-5 text-sm text-muted-foreground">
        Já tem conta?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="font-medium text-foreground underline decoration-(--link-underline) underline-offset-4 hover:text-muted-foreground"
        >
          Entrar
        </button>
      </p>
    </form>
  )
}
