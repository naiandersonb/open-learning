import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { BrandMark } from "@/components/brand-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { describeGoogleCallbackError } from "@/lib/auth/errors"
import { getCurrentUser } from "@/lib/auth/session"

import { LoginForm } from "./login-form"
import { LoginIllustration } from "./login-illustration"

export const metadata: Metadata = { title: "Entrar" }

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  if (await getCurrentUser()) redirect("/")

  const { error } = await searchParams
  // O Neon Auth só junta contas sozinho quando o e-mail já foi verificado.
  const linkGoogle = error === "account_not_linked"
  const googleError =
    typeof error === "string" && !linkGoogle
      ? describeGoogleCallbackError(error)
      : undefined

  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-header items-center justify-between border-b px-4 sm:px-6">
        <BrandMark />
        <ThemeToggle />
      </header>
      <main className="grid flex-1 lg:grid-cols-2">
        <LoginIllustration />
        <div className="flex items-center px-6 py-16 sm:px-14">
          <div className="mx-auto w-full max-w-md">
            <LoginForm googleError={googleError} linkGoogle={linkGoogle} />
          </div>
        </div>
      </main>
    </div>
  )
}
