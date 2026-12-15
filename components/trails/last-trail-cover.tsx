import { ChevronRightIcon } from "lucide-react"

import BackgroundPaths from "@/components/kokonutui/background-paths"
import SlideTextButton from "@/components/kokonutui/slide-text-button"
import { Badge } from "@/components/ui/badge"
import type { TrailSummary } from "@/lib/trails/repository"
import { cn } from "@/lib/utils"

/** Linhas discretas sob o texto, que fica à esquerda, e plenas à direita dele. */
const LINES_MASK =
  "linear-gradient(to right, rgb(0 0 0 / 0.25) 34rem, #000 46rem)"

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
      data-trail-color={trail.color}
      className="mx-4 mb-5.75 overflow-hidden rounded-lg border sm:mx-4.5"
    >
      <BackgroundPaths
        mask={LINES_MASK}
        className="min-h-69.5 flex-col items-start justify-start bg-card px-4 pt-4.25 pb-4.75 text-foreground dark:bg-card dark:text-foreground [&_canvas]:text-primary"
      >
        <Badge className="relative">
          {viewed ? "Última trilha vista" : "Última trilha atualizada"}
        </Badge>
        <h2 className="relative mt-3 max-w-2xl text-2xl leading-tight font-bold text-balance wrap-anywhere sm:text-[2rem]">
          {trail.title}
        </h2>
        {trail.description && (
          <p className="relative mt-1 line-clamp-4 max-w-135 leading-5 text-muted-foreground">
            {trail.description}
          </p>
        )}
        <div className="relative mt-auto pt-8">
          <ContinueButton href={`/trilhas/${trail.id}`} />
        </div>
      </BackgroundPaths>
    </section>
  )
}

/** Neutro em repouso; no hover, a cor da trilha sobe junto com o texto. */
function ContinueButton({ href }: { href: string }) {
  const label = (
    <>
      Continuar
      <ChevronRightIcon className="size-4" aria-hidden />
    </>
  )

  return (
    <SlideTextButton
      href={href}
      text={label}
      hoverText={
        <span className="flex items-center gap-2 text-primary-foreground">
          {label}
        </span>
      }
      className={cn(
        "isolate min-w-39 bg-(--primary-neutral) px-7 text-sm font-bold tracking-normal text-(--primary-neutral-foreground) hover:bg-(--primary-neutral) md:min-w-39",
        "before:absolute before:inset-0 before:-z-10 before:translate-y-full before:bg-primary before:transition-transform before:duration-200 before:ease-[cubic-bezier(0.77,0,0.175,1)] hover:before:translate-y-0 focus-visible:before:translate-y-0 motion-reduce:before:transition-none"
      )}
    />
  )
}
