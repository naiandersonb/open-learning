import { Progress, ProgressLabel } from "@/components/ui/progress"
import {
  progressLabel,
  type Progress as ProgressData,
} from "@/lib/trails/progress"
import { cn } from "@/lib/utils"

export function TrailProgress({
  progress,
  className,
}: {
  progress: ProgressData
  className?: string
}) {
  return (
    <Progress
      value={progress.percent}
      className={cn("gap-1.5 [&_[data-slot=progress-track]]:h-0.5", className)}
    >
      <ProgressLabel className="order-last text-xs">
        {progressLabel(progress)}
      </ProgressLabel>
    </Progress>
  )
}
