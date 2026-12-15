import Link from "next/link"

import { completedLessonsLabel, moduleCountLabel } from "@/lib/trails/labels"
import { moduleEndPercents, outlineProgress } from "@/lib/trails/progress"
import type { TrailSummary } from "@/lib/trails/repository"
import { cn } from "@/lib/utils"

import { LiquidFill } from "./liquid-fill"
import { TrailActionsMenu } from "./trail-actions-menu"
import { TrailColorScope } from "./trail-color-scope"

/** A partir daqui o líquido cobre o botão de ações, no topo do card. */
const MENU_SUBMERGED_AT = 92

export function TrailCard({ trail }: { trail: TrailSummary }) {
  const { percent } = outlineProgress(trail)

  return (
    <TrailColorScope color={trail.color} className="flex w-full min-w-0">
      <LiquidFill
        value={percent}
        submerged={<TrailCardContent trail={trail} submerged />}
        className="h-82 w-full min-w-0 border bg-card transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring hover:border-foreground/30"
      >
        <TrailCardContent trail={trail} />
        <TrailActionsMenu
          trail={trail}
          className={cn(
            "absolute top-2 right-2 z-20",
            percent >= MENU_SUBMERGED_AT &&
              "text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground aria-expanded:bg-primary-foreground/15 aria-expanded:text-primary-foreground dark:hover:bg-primary-foreground/15"
          )}
        />
      </LiquidFill>
    </TrailColorScope>
  )
}

/** Desenhado duas vezes, fora e dentro do líquido: as duas versões precisam ocupar o mesmo lugar. */
function TrailCardContent({
  trail,
  submerged = false,
}: {
  trail: TrailSummary
  submerged?: boolean
}) {
  const progress = outlineProgress(trail)
  const mutedText = submerged ? undefined : "text-muted-foreground"

  return (
    <div className="absolute inset-0 flex flex-col p-4 text-[0.8125rem]">
      <h2 className="mr-8 line-clamp-2 text-lg leading-snug font-semibold tracking-tight">
        {submerged ? (
          trail.title
        ) : (
          <Link
            href={`/trilhas/${trail.id}`}
            className="outline-none after:absolute after:inset-0 after:z-10"
          >
            {trail.title}
          </Link>
        )}
      </h2>
      <p className="mt-2.5 text-6xl leading-none font-semibold tracking-[-0.04em] tabular-nums">
        {progress.percent}
        <span className="ml-0.5 text-[1.75rem] font-medium tracking-normal">
          %
        </span>
      </p>
      <p className="mt-2 font-medium">{completedLessonsLabel(progress)}</p>
      {trail.description && (
        <p className={cn("mt-auto line-clamp-2", mutedText)}>
          {trail.description}
        </p>
      )}
      <p className={trail.description ? "mt-1.5" : "mt-auto"}>
        {moduleCountLabel(trail.modules.length)}
      </p>
      {moduleEndPercents(trail.modules).map((percent) => (
        <span
          key={percent}
          aria-hidden
          className="absolute right-0 h-px w-2.5 bg-current opacity-45"
          style={{ top: `${100 - percent}%` }}
        />
      ))}
    </div>
  )
}
