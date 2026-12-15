"use client"

import { SearchIcon } from "lucide-react"
import { useDeferredValue, useState } from "react"

import { Rings } from "@/components/rings"
import { Input } from "@/components/ui/input"
import type { TrailSummary } from "@/lib/trails/repository"
import { filterTrails } from "@/lib/trails/search"

import { NewTrailButton } from "./new-trail-button"
import { TrailCard } from "./trail-card"

export function TrailsBrowser({ trails }: { trails: TrailSummary[] }) {
  const [query, setQuery] = useState("")
  const deferredQuery = useDeferredValue(query)
  const visibleTrails = filterTrails(trails, deferredQuery)

  if (trails.length === 0) {
    return (
      <section className="relative grid justify-items-start gap-4 overflow-hidden border-y bg-card px-6 pt-52 pb-10 sm:px-10">
        <Rings className="-top-44 -left-44 size-88" />
        <h1 className="text-2xl font-semibold tracking-tight">
          Nenhuma trilha ainda
        </h1>
        <p className="max-w-md text-sm text-muted-foreground">
          Uma trilha agrupa módulos e aulas sobre um assunto, como “TypeScript”
          ou “Algoritmos”.
        </p>
        <NewTrailButton label="Criar primeira trilha" />
      </section>
    )
  }

  return (
    <section className="-mx-px border-y bg-background pb-5.75 dark:mx-0 dark:border-y-0 dark:bg-transparent">
      <div className="flex flex-wrap items-center gap-3 px-4 py-9.5 sm:pr-9.75 sm:pl-10.25 dark:pt-17.5 dark:pb-8.25 dark:sm:pr-9.25 dark:sm:pl-7.25">
        <h1 className="mr-auto text-2xl font-bold dark:md:translate-y-3.25">
          Minhas trilhas
        </h1>
        <label className="relative order-last flex w-full items-center md:order-none md:w-85.5">
          <span className="sr-only">Buscar nas minhas trilhas</span>
          <Input
            type="search"
            placeholder="Buscar nas minhas trilhas"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pr-12 pl-3.75"
          />
          <SearchIcon
            className="pointer-events-none absolute right-3.75 size-5.5 dark:text-muted-foreground"
            strokeWidth={1.9}
            aria-hidden
          />
        </label>
        <NewTrailButton />
      </div>
      {visibleTrails.length > 0 ? (
        <ul className="grid md:grid-cols-2 dark:gap-px">
          {visibleTrails.map((trail) => (
            <li
              key={trail.id}
              className="flex min-w-0 p-1.5 ring-border dark:pt-2.25 dark:pr-1.25 dark:pb-2 dark:ring-1"
            >
              <TrailCard trail={trail} />
            </li>
          ))}
        </ul>
      ) : (
        <p
          role="status"
          className="px-4 py-12 text-sm text-muted-foreground sm:px-7.5"
        >
          Nenhuma trilha encontrada para “{deferredQuery}”.
        </p>
      )}
    </section>
  )
}
