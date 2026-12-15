/*
 * Simulação adaptada do Liquid Gauge, da Kokonut UI (licença MIT, @dorianbaffier):
 * https://kokonutui.com/docs/cards/liquid-gauge
 *
 * A superfície é uma fileira de colunas ligadas por molas, então um empurrão se
 * espalha. O nível segue o valor em outra mola e passa um pouco do ponto antes de parar.
 * Medidas em pixels e segundos, com passo fixo.
 */
const COLUMNS = 28
const LAST_COLUMN = COLUMNS - 1
const STEP = 1 / 120
const MAX_ELAPSED = 0.05
const SPREAD = 2600
const RESTORE = 18
const SURFACE_DAMPING = 2.2
const LEVEL_STIFFNESS = 90
const LEVEL_DAMPING = 11
const STIR = 20
const STIR_REACH = 2
const MAX_STIR_DISTANCE = 40
const MAX_WAVE = 26
const BUBBLE_RATE = 0.06
const REST_ENERGY = 0.02

export const BUBBLE_COUNT = 10

type Size = { width: number; height: number }

type Bubble = {
  x: number
  y: number
  radius: number
  speed: number
  phase: number
  alive: boolean
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

/** Recorte parado, em porcentagem: acompanha a largura do card sem recalcular. */
export function flatClipPath(level: number, lift = 0) {
  const top = `calc(${100 - level}% - ${level > 0 ? lift : 0}px)`
  return `polygon(0% ${top}, 100% ${top}, 100% 100%, 0% 100%)`
}

export class LiquidSurface {
  readonly bubbles: Bubble[] = Array.from({ length: BUBBLE_COUNT }, () => ({
    x: 0,
    y: 0,
    radius: 0,
    speed: 0,
    phase: 0,
    alive: false,
  }))
  level = 0
  target = 0

  private levelSpeed = 0
  private heights = new Float64Array(COLUMNS)
  private speeds = new Float64Array(COLUMNS)
  private time = 0
  private pendingTime = 0
  private pendingBubbles = 0

  /** Avança a simulação e informa se ainda há movimento. */
  advance(elapsedSeconds: number, size: Size): boolean {
    const elapsed = Math.min(elapsedSeconds, MAX_ELAPSED)
    this.pendingTime += elapsed
    while (this.pendingTime >= STEP) {
      this.step()
      this.pendingTime -= STEP
    }
    this.spawnBubbles(elapsed, size)
    this.raiseBubbles(elapsed, size)
    return (
      this.energy() > REST_ENERGY || this.bubbles.some((bubble) => bubble.alive)
    )
  }

  settle() {
    this.level = this.target
    this.levelSpeed = 0
    this.heights.fill(0)
    this.speeds.fill(0)
    for (const bubble of this.bubbles) bubble.alive = false
  }

  /** Agita a superfície em volta de `position`, de 0 (esquerda) a 1 (direita). */
  stir(position: number, distance: number) {
    const center = position * LAST_COLUMN
    const push = Math.min(Math.abs(distance), MAX_STIR_DISTANCE) * STIR
    for (let i = 0; i < COLUMNS; i++) {
      const falloff = 1 - Math.abs(i - center) / STIR_REACH
      if (falloff > 0) this.speeds[i] += push * falloff
    }
  }

  clipPath({ width, height }: Size, lift = 0) {
    const surface = this.surfaceY(height)
    const points = Array.from(this.heights, (wave, i) => {
      const x = (i / LAST_COLUMN) * width
      return `${x.toFixed(1)}px ${(surface + wave - lift).toFixed(1)}px`
    })
    const floor = height + MAX_WAVE
    return `polygon(${points.join(", ")}, ${width}px ${floor}px, 0px ${floor}px)`
  }

  bubbleTransform({ x, y, radius, phase }: Bubble, nodeSize: number) {
    const sway = Math.sin(this.time * 7 + phase) * 2.5
    const offset = nodeSize / 2
    return `translate(${(x + sway - offset).toFixed(1)}px, ${(y - offset).toFixed(1)}px) scale(${(radius / offset).toFixed(3)})`
  }

  surfaceY(height: number) {
    return height * (1 - this.level / 100)
  }

  private step() {
    const { heights, speeds } = this
    this.levelSpeed +=
      ((this.target - this.level) * LEVEL_STIFFNESS -
        this.levelSpeed * LEVEL_DAMPING) *
      STEP
    this.level += this.levelSpeed * STEP

    for (let i = 0; i < COLUMNS; i++) {
      const left = heights[Math.max(0, i - 1)]
      const right = heights[Math.min(LAST_COLUMN, i + 1)]
      speeds[i] +=
        ((left + right - 2 * heights[i]) * SPREAD -
          heights[i] * RESTORE -
          speeds[i] * SURFACE_DAMPING) *
        STEP
    }
    for (let i = 0; i < COLUMNS; i++) {
      heights[i] = clamp(heights[i] + speeds[i] * STEP, -MAX_WAVE, MAX_WAVE)
    }
    this.time += STEP
  }

  private energy() {
    let energy =
      Math.abs(this.target - this.level) + Math.abs(this.levelSpeed) * 0.1
    for (let i = 0; i < COLUMNS; i++) {
      energy = Math.max(
        energy,
        Math.abs(this.heights[i]),
        Math.abs(this.speeds[i]) * 0.1
      )
    }
    return energy
  }

  /** Só há bolhas novas enquanto o nível sobe. */
  private spawnBubbles(elapsed: number, { width, height }: Size) {
    this.pendingBubbles += Math.max(0, this.levelSpeed) * BUBBLE_RATE * elapsed
    while (this.pendingBubbles >= 1) {
      this.pendingBubbles -= 1
      const free = this.bubbles.find((bubble) => !bubble.alive)
      if (!free) return
      free.alive = true
      free.x = width * (0.12 + Math.random() * 0.76)
      free.y = height - 6
      free.radius = 1.5 + Math.random() * 2.5
      free.speed = 70 + Math.random() * 80
      free.phase = Math.random() * Math.PI * 2
    }
  }

  private raiseBubbles(elapsed: number, { width, height }: Size) {
    const surface = this.surfaceY(height)
    for (const bubble of this.bubbles) {
      if (!bubble.alive) continue
      bubble.y -= bubble.speed * elapsed
      const column = clamp(
        Math.round((bubble.x / width) * LAST_COLUMN),
        0,
        LAST_COLUMN
      )
      if (bubble.y - bubble.radius <= surface + this.heights[column]) {
        bubble.alive = false
        this.speeds[column] += bubble.radius * 6
      }
    }
  }
}
