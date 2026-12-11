"use client"

import { PlusIcon } from "lucide-react"
import { useState } from "react"

import { TitleFormDialog } from "@/components/title-form-dialog"
import { Button } from "@/components/ui/button"
import { createTrailAction } from "@/lib/trails/actions"

export function NewTrailButton({ label = "Nova trilha" }: { label?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <PlusIcon data-icon="inline-start" />
        {label}
      </Button>
      <TitleFormDialog
        open={open}
        onOpenChange={setOpen}
        heading="Nova trilha"
        description="Dê um nome à trilha. Módulos e aulas entram depois."
        titleLabel="Título da trilha"
        submitLabel="Criar trilha"
        withDescription
        action={createTrailAction}
      />
    </>
  )
}
