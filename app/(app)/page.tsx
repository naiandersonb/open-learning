import type { Metadata } from "next"

import { TrailsBrowser } from "@/components/trails/trails-browser"
import { UserAvatar } from "@/components/user-avatar"
import { requireUser } from "@/lib/auth/session"
import { listTrailSummaries } from "@/lib/trails/repository"

export const metadata: Metadata = { title: "Minhas trilhas" }

export default async function MyTrailsPage() {
  const user = await requireUser()
  const trails = await listTrailSummaries(user.id)

  return (
    <main className="mx-auto w-full max-w-home flex-1 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-12 flex items-center gap-4 sm:mb-16">
        <UserAvatar name={user.name || user.email} />
        <p className="min-w-0 leading-tight text-muted-foreground">
          Bem-vindo(a) de volta,
          <span className="block truncate text-2xl font-semibold tracking-tight text-foreground">
            {user.name || user.email}
          </span>
        </p>
      </div>
      <TrailsBrowser trails={trails} />
    </main>
  )
}
