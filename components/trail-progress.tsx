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
      className={cn("gap-1.5 [&_[data-slot=progress-track]]:h-1", className)}
    >
      <ProgressLabel className="order-last text-xs font-normal tracking-normal text-muted-foreground normal-case">
        {progressLabel(progress)}
      </ProgressLabel>
    </Progress>
  )
}
