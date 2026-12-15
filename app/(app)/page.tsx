import type { Metadata } from "next"
import { cookies } from "next/headers"

import { LastTrailCover } from "@/components/trails/last-trail-cover"
import { TrailsBrowser } from "@/components/trails/trails-browser"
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
    <main className="mx-auto w-full max-w-home flex-1 sm:border-x">
      <p className="px-4 pt-13.75 pb-8 leading-5 sm:px-7.25 dark:pt-10.25 dark:pb-4.25">
        Bem-vindo de volta,
        <span className="mt-px block truncate text-2xl font-bold">
          {user.name || user.email}
        </span>
      </p>
      {last && <LastTrailCover trail={last.trail} viewed={last.viewed} />}
      <TrailsBrowser trails={trails} />
    </main>
  )
}
