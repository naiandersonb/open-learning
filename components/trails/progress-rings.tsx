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

const SIZE = 356
const CORE_RADIUS = 112
const RING_GAP = 6
const FONT_SIZE = 34
const CENTER = { x: SIZE, y: 0 }
const START_ANGLE = 90

/**
 * Um anel por módulo, do miolo para fora, e um trecho por aula, pintados com o
 * `--primary` do contexto. Sai do canto superior direito.
 */
export function ProgressRings({
  modules,
  className,
}: {
  modules: (ModuleLessons & { id?: string })[]
  className?: string
}) {
  const filterId = useId()
  const progress = outlineProgress({ modules })
  const started = progress.completed > 0
  const next = started ? nextLesson(modules) : null
  const bands = ringBands(modules, {
    size: SIZE,
    core: CORE_RADIUS,
    gap: RING_GAP,
  })
  const roughness = Math.min(
    EDGE_ROUGHNESS,
    (bands[0]?.width ?? CORE_RADIUS) * 0.4
  )
  const filter = `url(#${filterId})`

  // Centro de massa do quarto de círculo: é onde o número parece centralizado.
  const labelOffset = (4 * CORE_RADIUS) / (3 * Math.PI)

  return (
    <svg
      role="img"
      aria-label={progressLabel(progress)}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className={cn("block", className)}
    >
      <filter
        id={filterId}
        filterUnits="userSpaceOnUse"
        x={-SIZE * 0.05}
        y={-SIZE * 0.05}
        width={SIZE * 1.1}
        height={SIZE * 1.1}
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
        cx={CENTER.x}
        cy={CENTER.y}
        r={CORE_RADIUS}
        filter={filter}
        opacity={started ? 1 : PENDING_OPACITY}
        className="fill-primary"
      />
      {modules.map((module, moduleIndex) => {
        const { radius, width } = bands[moduleIndex]
        const segments = ringSegments({
          lessons: module.lessons,
          next,
          center: CENTER,
          radius,
          start: START_ANGLE,
          sweep: 90,
          gap: RING_GAP,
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
        x={SIZE - labelOffset}
        y={labelOffset + FONT_SIZE * 0.35}
        textAnchor="middle"
        fontSize={FONT_SIZE}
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
