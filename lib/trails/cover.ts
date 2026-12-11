const COVER_VARIANTS = [
  "slate",
  "teal",
  "seafoam",
  "mist",
  "pencil",
  "ink",
] as const

export type CoverVariant = (typeof COVER_VARIANTS)[number]

export type TrailCover = {
  variant: CoverVariant
  monogram: string
}

function hashString(value: string): number {
  let hash = 0
  for (const char of value) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  }
  return hash
}

export function trailMonogram(title: string): string {
  const words = title.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return "?"
  const letters =
    words.length === 1 ? words[0].slice(0, 2) : words[0][0] + words[1][0]
  return letters.toUpperCase()
}

export function trailCover(trailId: string, title: string): TrailCover {
  return {
    variant: COVER_VARIANTS[hashString(trailId) % COVER_VARIANTS.length],
    monogram: trailMonogram(title),
  }
}
