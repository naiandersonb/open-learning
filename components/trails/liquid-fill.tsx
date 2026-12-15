"use client"

import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

import { BUBBLE_COUNT, flatClipPath, LiquidSurface } from "./liquid-surface"

const RIM_HEIGHT = 3
const BUBBLE_SIZE = 8

/**
 * Card que enche com a cor `--primary` até `value` (0 a 100) e ondula sob o mouse.
 * `submerged` repete o conteúdo com as cores de dentro do líquido; só enfeita,
 * então fica fora da leitura de tela.
 */
export function LiquidFill({
  value,
  submerged,
  className,
  children,
}: {
  value: number
  submerged: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  const cardRef = useRef<HTMLElement>(null)
  const rimRef = useRef<HTMLDivElement>(null)
  const liquidRef = useRef<HTMLDivElement>(null)
  const setLevelRef = useRef<(level: number) => void>(null)

  useEffect(() => {
    const card = cardRef.current
    const rim = rimRef.current
    const liquid = liquidRef.current
    if (!card || !rim || !liquid) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const bubbleNodes =
      liquid.querySelectorAll<HTMLElement>("[data-slot=bubble]")
    const surface = new LiquidSurface()
    let frame = 0
    let lastFrameAt: number | null = null
    let pointerX: number | null = null

    function drawBubbles() {
      surface.bubbles.forEach((bubble, index) => {
        const { style } = bubbleNodes[index]
        style.opacity = bubble.alive ? "1" : "0"
        if (bubble.alive) {
          style.transform = surface.bubbleTransform(bubble, BUBBLE_SIZE)
        }
      })
    }

    function rest() {
      surface.settle()
      lastFrameAt = null
      rim!.style.clipPath = flatClipPath(surface.level, RIM_HEIGHT)
      liquid!.style.clipPath = flatClipPath(surface.level)
      drawBubbles()
    }

    function animate(now: number) {
      frame = 0
      const elapsed = lastFrameAt === null ? 0 : (now - lastFrameAt) / 1000
      lastFrameAt = now
      const size = { width: card!.clientWidth, height: card!.clientHeight }
      if (!surface.advance(elapsed, size)) return rest()

      rim!.style.clipPath = surface.clipPath(size, RIM_HEIGHT)
      liquid!.style.clipPath = surface.clipPath(size)
      drawBubbles()
      wake()
    }

    function wake() {
      if (!frame) frame = requestAnimationFrame(animate)
    }

    function onPointerMove(event: PointerEvent) {
      const distance = pointerX === null ? 0 : event.clientX - pointerX
      pointerX = event.clientX
      if (event.pointerType !== "mouse" || distance === 0) return
      if (reducedMotion.matches || surface.target === 0) return

      const rect = card!.getBoundingClientRect()
      if (event.clientY - rect.top < surface.surfaceY(rect.height)) return
      surface.stir((event.clientX - rect.left) / rect.width, distance)
      wake()
    }

    function onPointerLeave() {
      pointerX = null
    }

    setLevelRef.current = (level) => {
      surface.target = level
      if (reducedMotion.matches) rest()
      else wake()
    }
    card.addEventListener("pointermove", onPointerMove)
    card.addEventListener("pointerleave", onPointerLeave)

    return () => {
      cancelAnimationFrame(frame)
      setLevelRef.current = null
      card.removeEventListener("pointermove", onPointerMove)
      card.removeEventListener("pointerleave", onPointerLeave)
    }
  }, [])

  useEffect(() => setLevelRef.current?.(value), [value])

  return (
    <article
      ref={cardRef}
      className={cn("relative overflow-hidden", className)}
    >
      {children}
      <div
        ref={rimRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[color-mix(in_srgb,var(--primary)_45%,var(--card))]"
        style={{ clipPath: flatClipPath(0) }}
      />
      <div
        ref={liquidRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-primary text-primary-foreground"
        style={{ clipPath: flatClipPath(0) }}
      >
        {submerged}
        {Array.from({ length: BUBBLE_COUNT }, (_, index) => (
          <span
            key={index}
            data-slot="bubble"
            className="absolute top-0 left-0 size-2 rounded-full border border-current bg-current/20 opacity-0"
          />
        ))}
      </div>
    </article>
  )
}
