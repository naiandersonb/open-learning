import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { BrandMark } from "@/components/brand-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { getCurrentUser } from "@/lib/auth/session"

import { LoginForm } from "./login-form"
import { LoginIllustration } from "./login-illustration"

export const metadata: Metadata = { title: "Entrar" }

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/")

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
            <LoginForm />
          </div>
        </div>
      </main>
    </div>
  )
}
