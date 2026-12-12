"use client"

import { PlusIcon } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { createTrailAction } from "@/lib/trails/actions"

import { TrailFormDialog } from "./trail-form-dialog"

export function NewTrailButton({ label = "Nova trilha" }: { label?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button size="xl" onClick={() => setOpen(true)}>
        <PlusIcon data-icon="inline-start" />
        {label}
      </Button>
      <TrailFormDialog
        open={open}
        onOpenChange={setOpen}
        heading="Nova trilha"
        description="Dê um nome e uma cor à trilha. Módulos e aulas entram depois."
        submitLabel="Criar trilha"
        action={createTrailAction}
      />
    </>
  )
}
