"use client"

import { createContext, useContext } from "react"

import type { TrailColor } from "@/lib/trails/colors"

const TrailColorContext = createContext<TrailColor | undefined>(undefined)

/** Diálogos são montados fora do escopo no DOM; leem a cor daqui. */
export function useTrailColor() {
  return useContext(TrailColorContext)
}

export function TrailColorScope({
  color,
  ...props
}: React.ComponentProps<"div"> & { color: TrailColor }) {
  return (
    <TrailColorContext value={color}>
      <div data-trail-color={color} {...props} />
    </TrailColorContext>
  )
}
