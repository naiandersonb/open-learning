"use client"

import { CircleCheckIcon, CircleIcon } from "lucide-react"
import { useOptimistic, useState, useTransition } from "react"

import { Button } from "@/components/ui/button"
import { setLessonCompletedAction } from "@/lib/trails/actions"

export function LessonCompletionButton({
  lessonId,
  completed,
}: {
  lessonId: string
  completed: boolean
}) {
  const [optimisticCompleted, setOptimisticCompleted] = useOptimistic(completed)
  const [error, setError] = useState<string>()
  const [isPending, startTransition] = useTransition()

  function toggle() {
    const next = !optimisticCompleted
    setError(undefined)
    startTransition(async () => {
      setOptimisticCompleted(next)
      const result = await setLessonCompletedAction(lessonId, next)
      if (result.status === "error") setError(result.message)
    })
  }

  return (
    <div className="grid justify-items-start gap-2">
      <Button
        size="lg"
        variant={optimisticCompleted ? "outline" : "default"}
        aria-pressed={optimisticCompleted}
        disabled={isPending}
        onClick={toggle}
      >
        {optimisticCompleted ? (
          <CircleCheckIcon data-icon="inline-start" />
        ) : (
          <CircleIcon data-icon="inline-start" />
        )}
        {optimisticCompleted ? "Aula concluída" : "Marcar como concluída"}
      </Button>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
