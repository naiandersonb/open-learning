export const TRAIL_COLORS = [
  "neutral",
  "red",
  "orange",
  "amber",
  "lime",
  "green",
  "teal",
  "sky",
  "blue",
  "violet",
  "fuchsia",
  "pink",
] as const

export type TrailColor = (typeof TRAIL_COLORS)[number]

export const DEFAULT_TRAIL_COLOR: TrailColor = "neutral"

export const TRAIL_COLOR_LABELS: Record<TrailColor, string> = {
  neutral: "Neutro",
  red: "Vermelho",
  orange: "Laranja",
  amber: "Âmbar",
  lime: "Lima",
  green: "Verde",
  teal: "Turquesa",
  sky: "Celeste",
  blue: "Azul",
  violet: "Violeta",
  fuchsia: "Fúcsia",
  pink: "Rosa",
}
