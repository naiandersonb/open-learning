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
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4 sm:px-6">
          <BrandMark />
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-screen-xl flex-1 border-x lg:grid-cols-2">
        <LoginIllustration />
        <div className="flex items-center px-6 py-16 sm:px-14">
          <div className="w-full max-w-md">
            <LoginForm />
          </div>
        </div>
      </main>
    </div>
  )
}
