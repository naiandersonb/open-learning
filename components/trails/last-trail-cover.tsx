import { ChevronRightIcon } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import type { TrailSummary } from "@/lib/trails/repository"
import { cn } from "@/lib/utils"

/** No claro é um card solto; no escuro ocupa a moldura da página de lado a lado. */
export function LastTrailCover({
  trail,
  viewed,
}: {
  trail: Pick<TrailSummary, "id" | "title" | "description" | "color">
  viewed: boolean
}) {
  return (
    <section
      aria-label="Continuar estudando"
      className="relative mx-4 mb-5.75 flex min-h-70 flex-col items-start overflow-hidden rounded-lg border bg-card px-4 pt-4.25 pb-4.75 sm:mx-4.5 sm:px-14.75 dark:mx-0 dark:mb-0 dark:rounded-none dark:border-x-0 dark:bg-background dark:sm:px-7.25"
    >
      <TrailGlow color={trail.color} />
      <p className="relative text-sm">
        {viewed ? "Última trilha vista" : "Última trilha atualizada"}
      </p>
      <h2 className="relative mt-3 max-w-2xl text-2xl leading-tight font-bold text-balance wrap-anywhere sm:text-[2rem]">
        {trail.title}
      </h2>
      {trail.description && (
        <p className="relative mt-1 line-clamp-4 max-w-135 leading-5 text-muted-foreground dark:mt-2">
          {trail.description}
        </p>
      )}
      <div className="relative mt-auto pt-8">
        <Link
          href={`/trilhas/${trail.id}`}
          className={cn(
            buttonVariants({ size: "xl" }),
            "w-39 justify-start gap-4 pr-0"
          )}
        >
          Continuar
          <ChevronRightIcon data-icon="inline-end" aria-hidden />
        </Link>
      </div>
    </section>
  )
}

/** Mancha desfocada no canto direito, tingida com a cor da trilha. */
function TrailGlow({ color }: { color: TrailSummary["color"] }) {
  return (
    <div
      aria-hidden
      data-trail-color={color}
      className="pointer-events-none absolute top-0 right-0 opacity-50 sm:opacity-100"
    >
      <svg
        width={400}
        height={400}
        className="overflow-visible blur-[85.6px] dark:-translate-x-9.5 dark:opacity-20"
      >
        <circle cx={318.5} cy={134.5} r={141.5} className="fill-primary" />
        <ellipse cx={327} cy={207} rx={125} ry={114} fill="#8b918a" />
        <circle cx={399.5} cy={222.5} r={80.5} fill="#f9f9f8" />
      </svg>
    </div>
  )
}
