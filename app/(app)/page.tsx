import type { Metadata } from "next"

import { TrailsBrowser } from "@/components/trails/trails-browser"
import { requireUser } from "@/lib/auth/session"
import { listTrailSummaries } from "@/lib/trails/repository"

export const metadata: Metadata = { title: "Minhas trilhas" }

export default async function MyTrailsPage() {
  const user = await requireUser()
  const trails = await listTrailSummaries(user.id)

  return (
    <main className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-frame flex-1 border-x">
        <header className="grid gap-4 px-6 pt-14 pb-10 sm:px-10">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            {trails.length === 1 ? "1 trilha" : `${trails.length} trilhas`}
          </p>
          <h1 className="max-w-3xl font-heading text-4xl leading-tight font-medium tracking-[-0.04em] sm:text-5xl">
            Minhas trilhas.{" "}
            <span className="text-soft-foreground">
              Organize suas trilhas de estudo em módulos e aulas.
            </span>
          </h1>
        </header>
        <TrailsBrowser trails={trails} />
      </div>
    </main>
  )
}
