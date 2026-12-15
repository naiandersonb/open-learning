"use client"

import { useEffect } from "react"

import { LAST_TRAIL_COOKIE } from "@/lib/trails/last-viewed"

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365

/** Roda só quando a trilha é aberta de fato; a pré-carga do link não conta. */
export function RememberTrail({ trailId }: { trailId: string }) {
  useEffect(() => {
    document.cookie = `${LAST_TRAIL_COOKIE}=${trailId}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`
  }, [trailId])

  return null
}
