"use client"

import { EllipsisVerticalIcon, PencilIcon, Trash2Icon } from "lucide-react"
import { useState } from "react"

import { ConfirmDialog } from "@/components/confirm-dialog"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { deleteTrailAction, updateTrailAction } from "@/lib/trails/actions"
import type { TrailColor } from "@/lib/trails/colors"

import { TrailFormDialog } from "./trail-form-dialog"

type TrailActionsMenuProps = {
  trail: {
    id: string
    title: string
    description: string | null
    color: TrailColor
  }
  className?: string
}

export function TrailActionsMenu({ trail, className }: TrailActionsMenuProps) {
  const [dialog, setDialog] = useState<"edit" | "delete" | null>(null)
  const closeDialog = (open: boolean) => !open && setDialog(null)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Ações da trilha ${trail.title}`}
              className={className}
            />
          }
        >
          <EllipsisVerticalIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setDialog("edit")}>
            <PencilIcon />
            Editar
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={() => setDialog("delete")}
          >
            <Trash2Icon />
            Excluir
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <TrailFormDialog
        open={dialog === "edit"}
        onOpenChange={closeDialog}
        heading="Editar trilha"
        submitLabel="Salvar"
        trail={trail}
        action={updateTrailAction.bind(null, trail.id)}
      />
      <ConfirmDialog
        open={dialog === "delete"}
        onOpenChange={closeDialog}
        title="Excluir trilha?"
        description={`“${trail.title}” e todos os módulos e aulas dela serão apagados. Não dá para desfazer.`}
        confirmLabel="Excluir trilha"
        onConfirm={() => deleteTrailAction(trail.id)}
      />
    </>
  )
}
