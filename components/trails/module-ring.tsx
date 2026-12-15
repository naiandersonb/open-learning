import type { ModuleLessons } from "@/lib/trails/progress"
import { ringSegments } from "@/lib/trails/ring-geometry"
import { cn } from "@/lib/utils"

const PENDING_OPACITY = 0.22

/** Número do módulo cercado por um trecho por aula. O texto ao lado informa o progresso. */
export function ModuleRing({
  number,
  module,
}: {
  number: number
  module: ModuleLessons
}) {
  const started = module.lessons.some((lesson) => lesson.completed)
  const segments = ringSegments({
    lessons: module.lessons,
    center: { x: 30, y: 30 },
    radius: 26,
    start: -90,
    sweep: 360,
    gap: 6,
  })

  return (
    <svg aria-hidden viewBox="0 0 60 60" className="size-15 shrink-0">
      <g fill="none" strokeWidth={6} className="stroke-primary">
        {segments.map((segment) => (
          <path
            key={segment.path}
            d={segment.path}
            opacity={
              PENDING_OPACITY + (1 - PENDING_OPACITY) * segment.completion
            }
          />
        ))}
      </g>
      <circle
        cx={30}
        cy={30}
        r={19}
        className={started ? "fill-primary" : "fill-card"}
      />
      <text
        x={30}
        y={35}
        textAnchor="middle"
        fontSize={14}
        className={cn(
          "font-semibold tabular-nums",
          started ? "fill-primary-foreground" : "fill-foreground"
        )}
      >
        {String(number).padStart(2, "0")}
      </text>
    </svg>
  )
}
