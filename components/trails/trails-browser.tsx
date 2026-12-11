"use client"

import { RouteIcon, SearchIcon } from "lucide-react"
import { useDeferredValue, useState } from "react"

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
      <section className="flex flex-col items-start gap-4 border-t px-6 py-16 sm:px-10">
        <span className="grid size-12 -rotate-6 place-items-center border-2 border-[#121212] bg-[#f2845c] text-[#121212]">
          <RouteIcon />
        </span>
        <h2 className="font-heading text-2xl font-medium tracking-tight">
          Nenhuma trilha ainda
        </h2>
        <p className="max-w-md text-sm text-muted-foreground">
          Uma trilha agrupa módulos e aulas sobre um assunto, como “TypeScript”
          ou “Algoritmos”.
        </p>
        <NewTrailButton label="Criar primeira trilha" />
      </section>
    )
  }

  return (
    <section className="grid overflow-hidden">
      <div className="flex flex-col-reverse gap-3 border-t px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <NewTrailButton />
        <label className="relative flex items-center sm:w-80">
          <SearchIcon
            className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground"
            aria-hidden
          />
          <span className="sr-only">Buscar nas minhas trilhas</span>
          <Input
            type="search"
            placeholder="Buscar nas minhas trilhas"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-10"
          />
        </label>
      </div>
      {visibleTrails.length > 0 ? (
        <ul className="-mr-px grid border-t sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleTrails.map((trail) => (
            <li key={trail.id} className="flex border-r border-b">
              <TrailCard trail={trail} />
            </li>
          ))}
        </ul>
      ) : (
        <p
          role="status"
          className="border-t px-6 py-12 text-sm text-muted-foreground sm:px-10"
        >
          Nenhuma trilha encontrada para “{deferredQuery}”.
        </p>
      )}
    </section>
  )
}
