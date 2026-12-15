import { CheckIcon } from "lucide-react"

import {
  TRAIL_COLOR_LABELS,
  TRAIL_COLORS,
  type TrailColor,
} from "@/lib/trails/colors"

export function TrailColorField({
  defaultValue,
  error,
}: {
  defaultValue: TrailColor
  error?: string
}) {
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-sm font-medium">Cor da trilha</legend>
      <div className="grid w-fit grid-cols-6 gap-3">
        {TRAIL_COLORS.map((color) => (
          <label
            key={color}
            data-trail-color={color}
            title={TRAIL_COLOR_LABELS[color]}
            className="grid size-9 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground ring-offset-2 ring-offset-popover transition-transform hover:scale-110 has-checked:ring-2 has-checked:ring-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring motion-reduce:transition-none"
          >
            <input
              type="radio"
              name="color"
              value={color}
              defaultChecked={color === defaultValue}
              aria-label={TRAIL_COLOR_LABELS[color]}
              className="peer sr-only"
            />
            <CheckIcon
              aria-hidden
              className="hidden size-4 peer-checked:block"
            />
          </label>
        ))}
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </fieldset>
  )
}
