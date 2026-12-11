"use client"

import { PlusIcon } from "lucide-react"
import { useState } from "react"

import { TitleFormDialog } from "@/components/title-form-dialog"
import { Button } from "@/components/ui/button"
import { createModuleAction } from "@/lib/trails/actions"

export function NewModuleButton({
  trailId,
  variant = "outline",
  className,
}: {
  trailId: string
  variant?: "outline" | "default"
  className?: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        variant={variant}
        size="sm"
        className={className}
        onClick={() => setOpen(true)}
      >
        <PlusIcon data-icon="inline-start" />
        Novo módulo
      </Button>
      <TitleFormDialog
        open={open}
        onOpenChange={setOpen}
        heading="Novo módulo"
        description="Módulos agrupam aulas relacionadas dentro da trilha."
        titleLabel="Título do módulo"
        submitLabel="Criar módulo"
        action={createModuleAction.bind(null, trailId)}
      />
    </>
  )
}
