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
      <section className="relative grid justify-items-start gap-4 overflow-hidden border bg-card px-6 pt-52 pb-10 sm:px-10">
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
    <section className="grid gap-7">
      <div className="flex flex-wrap items-center gap-4 sm:gap-6">
        <h1 className="mr-auto text-2xl font-semibold tracking-tight">
          Minhas trilhas
        </h1>
        <label className="relative order-last flex w-full items-center md:order-none md:w-96">
          <span className="sr-only">Buscar nas minhas trilhas</span>
          <Input
            type="search"
            placeholder="Buscar nas minhas trilhas"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-12 pr-12 md:text-base"
          />
          <SearchIcon
            className="pointer-events-none absolute right-4 size-5"
            aria-hidden
          />
        </label>
        <NewTrailButton />
      </div>
      {visibleTrails.length > 0 ? (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(16rem,100%),1fr))] gap-6">
          {visibleTrails.map((trail) => (
            <li key={trail.id} className="flex min-w-0">
              <TrailCard trail={trail} />
            </li>
          ))}
        </ul>
      ) : (
        <p role="status" className="py-12 text-sm text-muted-foreground">
          Nenhuma trilha encontrada para “{deferredQuery}”.
        </p>
      )}
    </section>
  )
}
