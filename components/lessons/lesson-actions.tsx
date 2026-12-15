"use client"

import { PencilIcon, Trash2Icon } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { ConfirmDialog } from "@/components/confirm-dialog"
import { Button, buttonVariants } from "@/components/ui/button"
import { deleteLessonAction } from "@/lib/trails/actions"
import { cn } from "@/lib/utils"

export function LessonActions({
  lesson,
  editHref,
}: {
  lesson: { id: string; title: string }
  editHref: string
}) {
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="flex gap-2">
      <Link
        href={editHref}
        className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
      >
        <PencilIcon data-icon="inline-start" />
        Editar
      </Link>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Excluir aula"
        onClick={() => setConfirming(true)}
      >
        <Trash2Icon />
      </Button>
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title="Excluir aula?"
        description={`“${lesson.title}” e todo o conteúdo dela serão apagados. Não dá para desfazer.`}
        confirmLabel="Excluir aula"
        onConfirm={() => deleteLessonAction(lesson.id)}
      />
    </div>
  )
}
