import { useId } from "react"

import { nextLesson } from "@/lib/trails/navigation"
import {
  outlineProgress,
  progressLabel,
  type ModuleLessons,
} from "@/lib/trails/progress"
import { ringBands, ringSegments } from "@/lib/trails/ring-geometry"
import { cn } from "@/lib/utils"

const PENDING_OPACITY = 0.16
const EDGE_ROUGHNESS = 4.3

const VARIANTS = {
  card: { size: 176, core: 66, gap: 5, fontSize: 16, start: 0 },
  header: { size: 356, core: 112, gap: 6, fontSize: 34, start: 90 },
}

/**
 * Um anel por módulo, do miolo para fora, e um trecho por aula, pintados com o
 * `--primary` do contexto. `card` sai do canto superior esquerdo e `header`, do direito.
 */
export function ProgressRings({
  modules,
  variant,
  className,
}: {
  modules: (ModuleLessons & { id?: string })[]
  variant: keyof typeof VARIANTS
  className?: string
}) {
  const filterId = useId()
  const { size, core, gap, fontSize, start } = VARIANTS[variant]
  const center = { x: variant === "header" ? size : 0, y: 0 }
  const progress = outlineProgress({ modules })
  const started = progress.completed > 0
  const next = started ? nextLesson(modules) : null
  const bands = ringBands(modules, { size, core, gap })
  const roughness = Math.min(EDGE_ROUGHNESS, (bands[0]?.width ?? core) * 0.4)
  const filter = `url(#${filterId})`

  // Centro de massa do quarto de círculo: é onde o número parece centralizado.
  const labelOffset = (4 * core) / (3 * Math.PI)

  return (
    <svg
      role="img"
      aria-label={progressLabel(progress)}
      viewBox={`0 0 ${size} ${size}`}
      className={cn("block", className)}
    >
      <filter
        id={filterId}
        filterUnits="userSpaceOnUse"
        x={-size * 0.05}
        y={-size * 0.05}
        width={size * 1.1}
        height={size * 1.1}
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.16 0.055"
          numOctaves={3}
          seed={3678}
        />
        <feDisplacementMap
          in="SourceGraphic"
          scale={roughness}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
      <circle
        cx={center.x}
        cy={center.y}
        r={core}
        filter={filter}
        opacity={started ? 1 : PENDING_OPACITY}
        className="fill-primary"
      />
      {modules.map((module, moduleIndex) => {
        const { radius, width } = bands[moduleIndex]
        const segments = ringSegments({
          lessons: module.lessons,
          next,
          center,
          radius,
          start,
          sweep: 90,
          gap,
        })
        const nextSegment = segments.find((segment) => segment.isNext)
        return (
          <g
            key={module.id ?? moduleIndex}
            data-ring={module.id}
            fill="none"
            strokeWidth={width}
            className="stroke-primary transition-opacity"
          >
            <g filter={filter}>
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
            {nextSegment && (
              <g className="motion-safe:animate-pulse">
                <path d={nextSegment.path} filter={filter} opacity={0.5} />
              </g>
            )}
          </g>
        )
      })}
      <text
        x={center.x === 0 ? labelOffset : size - labelOffset}
        y={labelOffset + fontSize * 0.35}
        textAnchor="middle"
        fontSize={fontSize}
        className={cn(
          "font-semibold",
          started ? "fill-primary-foreground" : "fill-foreground"
        )}
      >
        {progress.percent}%
      </text>
    </svg>
  )
}
