import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

const RING_RADII = [84, 138, 192, 246, 299]

export function LastTrailCover({
  trail,
  viewed,
}: {
  trail: { id: string; title: string }
  viewed: boolean
}) {
  return (
    <section
      aria-label="Continuar estudando"
      className="relative flex min-h-75 flex-col items-start justify-between gap-10 overflow-hidden border bg-card p-6 sm:p-10"
    >
      <svg
        aria-hidden
        viewBox="0 0 300 300"
        fill="none"
        strokeWidth={1.5}
        className="absolute right-0 bottom-0 w-[42%] max-w-75 stroke-border"
      >
        {RING_RADII.map((radius) => (
          <circle key={radius} cx={300} cy={300} r={radius} />
        ))}
      </svg>
      <div className="relative grid gap-2">
        <p className="text-sm text-muted-foreground">
          {viewed ? "Última trilha vista" : "Última trilha atualizada"}
        </p>
        <h2 className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.04em] text-balance wrap-anywhere">
          {trail.title}
        </h2>
      </div>
      <Link
        href={`/trilhas/${trail.id}`}
        className={buttonVariants({ size: "xl", className: "relative" })}
      >
        Continuar
        <ArrowRightIcon data-icon="inline-end" aria-hidden />
      </Link>
    </section>
  )
}
