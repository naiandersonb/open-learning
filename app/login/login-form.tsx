"use client"

import { useActionState, useState } from "react"

import { FormField } from "@/components/form-field"
import { FormMessage } from "@/components/form-message"
import { Button } from "@/components/ui/button"
import { initialFormState } from "@/lib/form-state"

import { signInAction, signUpAction } from "./actions"
import { GoogleSignIn } from "./google-sign-in"

type Mode = "sign-in" | "sign-up"

type LoginFormProps = {
  googleError?: string
  /** Entrar com a senha também conecta o Google à conta. */
  linkGoogle?: boolean
}

export function LoginForm({ googleError, linkGoogle = false }: LoginFormProps) {
  const [mode, setMode] = useState<Mode>("sign-in")
  const isSignIn = mode === "sign-in"

  return (
    <div className="grid gap-6">
      {isSignIn ? <SignInForm linkGoogle={linkGoogle} /> : <SignUpForm />}
      <div className="flex items-center gap-3 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
        ou
      </div>
      <GoogleSignIn callbackError={googleError} />
      <p className="border-t pt-5 text-sm text-muted-foreground">
        {isSignIn ? "Ainda não tem conta?" : "Já tem conta?"}{" "}
        <button
          type="button"
          onClick={() => setMode(isSignIn ? "sign-up" : "sign-in")}
          className="font-medium text-foreground underline decoration-primary underline-offset-4 hover:text-muted-foreground"
        >
          {isSignIn ? "Criar conta" : "Entrar"}
        </button>
      </p>
    </div>
  )
}

function SignInForm({ linkGoogle }: { linkGoogle: boolean }) {
  const [state, formAction, isPending] = useActionState(
    signInAction,
    linkGoogle
      ? {
          ...initialFormState,
          message:
            "Você já tem uma conta com este e-mail. Entre com sua senha para conectar o Google a ela.",
        }
      : initialFormState
  )

  return (
    <form action={formAction} noValidate className="grid gap-6">
      <div className="grid gap-1">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Entrar
        </h1>
        <p className="text-muted-foreground">Acesse suas trilhas de estudo.</p>
      </div>
      {linkGoogle && <input type="hidden" name="linkGoogle" value="true" />}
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
        {isPending
          ? "Entrando…"
          : linkGoogle
            ? "Entrar e conectar o Google"
            : "Entrar"}
      </Button>
    </form>
  )
}

function SignUpForm() {
  const [state, formAction, isPending] = useActionState(
    signUpAction,
    initialFormState
  )

  return (
    <form action={formAction} noValidate className="grid gap-6">
      <div className="grid gap-1">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Criar conta
        </h1>
        <p className="text-muted-foreground">Seu espaço pessoal de estudos.</p>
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
    </form>
  )
}
