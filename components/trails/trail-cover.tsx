import { trailCover } from "@/lib/trails/cover"
import { cn } from "@/lib/utils"

export function TrailCover({
  trailId,
  title,
  className,
}: {
  trailId: string
  title: string
  className?: string
}) {
  const { variant, monogram } = trailCover(trailId, title)

  return (
    <div
      aria-hidden
      data-variant={variant}
      className={cn(
        "trail-cover relative grid place-items-center overflow-hidden",
        className
      )}
    >
      <span className="trail-cover-plate grid h-1/2 min-h-20 w-2/5 min-w-28 -rotate-6 place-items-center border-2 border-[#121212]">
        <span className="rotate-6 font-mono text-4xl font-medium text-[#121212]">
          {monogram}
        </span>
      </span>
    </div>
  )
}
