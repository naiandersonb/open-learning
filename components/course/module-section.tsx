"use client"

import {
  ChevronDownIcon,
  EllipsisIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { ConfirmDialog } from "@/components/confirm-dialog"
import { TitleFormDialog } from "@/components/title-form-dialog"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  createLessonAction,
  deleteModuleAction,
  renameModuleAction,
} from "@/lib/trails/actions"
import { moduleProgress } from "@/lib/trails/progress"
import type { TrailOutline } from "@/lib/trails/repository"
import { cn } from "@/lib/utils"

type ModuleSectionProps = {
  trailId: string
  module: TrailOutline["modules"][number]
  activeLessonId: string | null
}

export function ModuleSection({
  trailId,
  module,
  activeLessonId,
}: ModuleSectionProps) {
  const progress = moduleProgress(module)
  const containsActive = module.lessons.some(
    (lesson) => lesson.id === activeLessonId
  )
  const [open, setOpen] = useState(
    containsActive || module.lessons.length === 0
  )
  const [dialog, setDialog] = useState<"lesson" | "rename" | "delete" | null>(
    null
  )
  const closeDialog = (isOpen: boolean) => !isOpen && setDialog(null)

  return (
    <Collapsible
      open={open || containsActive}
      onOpenChange={setOpen}
      className="border-b"
    >
      <div className="flex items-center gap-1 pr-3">
        <CollapsibleTrigger className="group/trigger flex min-w-0 flex-1 items-center justify-between gap-2 py-3.5 pl-6 text-left text-[15px] font-medium outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
          <span className="truncate">{module.title}</span>
          <span className="sr-only">
            {`, ${progress.completed} de ${progress.total} aulas concluídas`}
          </span>
          <span
            aria-hidden
            className="ml-auto shrink-0 font-mono text-xs font-normal text-muted-foreground tabular-nums"
          >
            {progress.completed}/{progress.total}
          </span>
          <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[panel-open]/trigger:rotate-180" />
        </CollapsibleTrigger>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label={`Ações do módulo ${module.title}`}
              />
            }
          >
            <EllipsisIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setDialog("lesson")}>
              <PlusIcon />
              Nova aula
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setDialog("rename")}>
              <PencilIcon />
              Renomear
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
      </div>
      <CollapsibleContent>
        <ul className="grid pb-3">
          {module.lessons.map((lesson) => {
            const active = lesson.id === activeLessonId
            return (
              <li key={lesson.id}>
                <Link
                  href={`/trilhas/${trailId}/aulas/${lesson.id}`}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2.5 py-2 pr-6 pl-10 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                    active &&
                      "bg-accent font-medium text-foreground shadow-[inset_3px_0_0_var(--progress)]"
                  )}
                >
                  <span className="truncate">{lesson.title}</span>
                  {lesson.completed ? (
                    <>
                      {" "}
                      <span className="sr-only">(concluída)</span>
                      <span
                        className="ml-auto size-2.5 shrink-0 border border-foreground bg-state-done"
                        aria-hidden
                      />
                    </>
                  ) : (
                    <span
                      className="ml-auto size-2.5 shrink-0 border border-border"
                      aria-hidden
                    />
                  )}
                </Link>
              </li>
            )
          })}
          <li>
            <button
              type="button"
              onClick={() => setDialog("lesson")}
              className="flex w-full items-center gap-2.5 py-2 pr-6 pl-10 text-sm font-medium text-foreground hover:bg-accent"
            >
              <PlusIcon className="size-4" aria-hidden />
              Nova aula
            </button>
          </li>
        </ul>
      </CollapsibleContent>
      <TitleFormDialog
        open={dialog === "lesson"}
        onOpenChange={closeDialog}
        heading="Nova aula"
        description={`Em “${module.title}”. O conteúdo você escreve no editor em seguida.`}
        titleLabel="Título da aula"
        submitLabel="Criar aula"
        action={createLessonAction.bind(null, module.id)}
      />
      <TitleFormDialog
        open={dialog === "rename"}
        onOpenChange={closeDialog}
        heading="Renomear módulo"
        titleLabel="Título do módulo"
        submitLabel="Salvar"
        defaultValues={{ title: module.title }}
        action={renameModuleAction.bind(null, module.id)}
      />
      <ConfirmDialog
        open={dialog === "delete"}
        onOpenChange={closeDialog}
        title="Excluir módulo?"
        description={`“${module.title}” e suas ${module.lessons.length} aula(s) serão apagados. Não dá para desfazer.`}
        confirmLabel="Excluir módulo"
        onConfirm={() => deleteModuleAction(module.id)}
      />
    </Collapsible>
  )
}
