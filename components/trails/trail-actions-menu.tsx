"use client"

import { EllipsisVerticalIcon, PencilIcon, Trash2Icon } from "lucide-react"
import { useState } from "react"

import { ConfirmDialog } from "@/components/confirm-dialog"
import { TitleFormDialog } from "@/components/title-form-dialog"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { deleteTrailAction, updateTrailAction } from "@/lib/trails/actions"
import { cn } from "@/lib/utils"

type TrailActionsMenuProps = {
  trail: { id: string; title: string; description: string | null }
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
              variant="outline"
              size="icon-sm"
              aria-label={`Ações da trilha ${trail.title}`}
              className={cn("bg-background", className)}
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
      <TitleFormDialog
        open={dialog === "edit"}
        onOpenChange={closeDialog}
        heading="Editar trilha"
        titleLabel="Título da trilha"
        submitLabel="Salvar"
        withDescription
        defaultValues={trail}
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
