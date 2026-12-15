import type { ModuleLessons } from "./progress"

type Point = { x: number; y: number }

export type RingSegment = {
  path: string
  /** Fração concluída, de 0 a 1. Fica no meio quando o trecho reúne várias aulas. */
  completion: number
  isNext: boolean
}

/** Abaixo disso, em unidades do desenho, os trechos viram ruído: as aulas são agrupadas. */
const MIN_SEGMENT_PITCH = 8
const MAX_GAP_SHARE = 0.4

const toRadians = (degrees: number) => (degrees * Math.PI) / 180
const toDegrees = (radians: number) => (radians * 180) / Math.PI
const round = (value: number) => Number(value.toFixed(2))

function arcPath(center: Point, radius: number, start: number, end: number) {
  const pointAt = (angle: number) =>
    `${round(center.x + radius * Math.cos(toRadians(angle)))} ${round(center.y + radius * Math.sin(toRadians(angle)))}`
  const largeArc = end - start > 180 ? 1 : 0
  return `M${pointAt(start)}A${round(radius)} ${round(radius)} 0 ${largeArc} 1 ${pointAt(end)}`
}

/** Divide um arco em um trecho por aula. Ângulos em graus, no sentido horário. */
export function ringSegments<Lesson extends { completed: boolean }>({
  lessons,
  next = null,
  center,
  radius,
  start,
  sweep,
  gap,
}: {
  lessons: Lesson[]
  next?: Lesson | null
  center: Point
  radius: number
  start: number
  sweep: number
  gap: number
}): RingSegment[] {
  const length = radius * toRadians(sweep)
  const count = Math.max(
    1,
    Math.min(lessons.length, Math.floor(length / MIN_SEGMENT_PITCH))
  )
  const gapAngle = toDegrees(
    Math.min(gap, (length / count) * MAX_GAP_SHARE) / radius
  )
  const closed = sweep === 360
  const step = (closed ? sweep : sweep + gapAngle) / count
  const first = closed ? start + gapAngle / 2 : start

  return Array.from({ length: count }, (_, index) => {
    const from = first + index * step
    const group = lessons.slice(
      Math.ceil((index * lessons.length) / count),
      Math.ceil(((index + 1) * lessons.length) / count)
    )
    const completed = group.filter((lesson) => lesson.completed).length
    return {
      path: arcPath(center, radius, from, from + step - gapAngle),
      completion: group.length === 0 ? 0 : completed / group.length,
      isNext: next !== null && group.includes(next),
    }
  })
}

/** Raio e espessura do anel de cada módulo, do miolo para fora. */
export function ringBands(
  modules: ModuleLessons[],
  { size, core, gap }: { size: number; core: number; gap: number }
) {
  const roughEdge = 6
  const pitch = Math.min(
    (size - roughEdge - core) / modules.length,
    size * 0.16 + gap
  )
  const bandGap = Math.min(gap, pitch * MAX_GAP_SHARE)
  const width = pitch - bandGap

  return modules.map((_, index) => ({
    radius: core + bandGap + width / 2 + index * pitch,
    width,
  }))
}
