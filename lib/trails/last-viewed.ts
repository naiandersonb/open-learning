/** Guarda o id da última trilha aberta neste navegador. */
export const LAST_TRAIL_COOKIE = "ultima-trilha"

/** Sem registro válido, vale a primeira da lista, que é a atualizada por último. */
export function lastTrail<Trail extends { id: string }>(
  trails: Trail[],
  viewedTrailId: string | undefined
): { trail: Trail; viewed: boolean } | null {
  const viewedTrail = trails.find((trail) => trail.id === viewedTrailId)
  if (viewedTrail) return { trail: viewedTrail, viewed: true }
  return trails.length > 0 ? { trail: trails[0], viewed: false } : null
}
