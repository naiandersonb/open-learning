import type { Metadata } from "next"
import { cookies } from "next/headers"

import { LastTrailCover } from "@/components/trails/last-trail-cover"
import { TrailsBrowser } from "@/components/trails/trails-browser"
import { UserAvatar } from "@/components/user-avatar"
import { requireUser } from "@/lib/auth/session"
import { LAST_TRAIL_COOKIE, lastTrail } from "@/lib/trails/last-viewed"
import { listTrailSummaries } from "@/lib/trails/repository"

export const metadata: Metadata = { title: "Minhas trilhas" }

export default async function MyTrailsPage() {
  const user = await requireUser()
  const trails = await listTrailSummaries(user.id)
  const last = lastTrail(
    trails,
    (await cookies()).get(LAST_TRAIL_COOKIE)?.value
  )

  return (
    <main className="mx-auto w-full max-w-home flex-1 px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-10 flex items-center gap-4">
        <UserAvatar name={user.name || user.email} />
        <p className="min-w-0 leading-tight text-muted-foreground">
          Bem-vindo(a) de volta,
          <span className="block truncate text-2xl font-semibold tracking-tight text-foreground">
            {user.name || user.email}
          </span>
        </p>
      </div>
      {last && (
        <div className="mb-10">
          <LastTrailCover trail={last.trail} viewed={last.viewed} />
        </div>
      )}
      <TrailsBrowser trails={trails} />
    </main>
  )
}
