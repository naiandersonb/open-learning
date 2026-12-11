"use client"

import { useActionState, useEffect } from "react"

import { FormField } from "@/components/form-field"
import { FormMessage } from "@/components/form-message"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { initialFormState, type FormState } from "@/lib/form-state"

export type FormAction = (
  previous: FormState,
  formData: FormData
) => Promise<FormState>

type TitleFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  heading: string
  description?: string
  titleLabel: string
  submitLabel: string
  action: FormAction
  defaultValues?: { title?: string; description?: string | null }
  withDescription?: boolean
}

export function TitleFormDialog(props: TitleFormDialogProps) {
  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent>{props.open && <TitleForm {...props} />}</DialogContent>
    </Dialog>
  )
}

function TitleForm({
  onOpenChange,
  heading,
  description,
  titleLabel,
  submitLabel,
  action,
  defaultValues,
  withDescription,
}: TitleFormDialogProps) {
  const [state, formAction, isPending] = useActionState(
    action,
    initialFormState
  )

  useEffect(() => {
    if (state.status === "success") onOpenChange(false)
  }, [state, onOpenChange])

  return (
    <form action={formAction} noValidate className="grid gap-6">
      <DialogHeader>
        <DialogTitle>{heading}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
      </DialogHeader>
      <FormField
        label={titleLabel}
        name="title"
        required
        autoFocus
        maxLength={120}
        defaultValue={state.values?.title ?? defaultValues?.title}
        error={state.fieldErrors?.title}
      />
      {withDescription && (
        <FormField
          multiline
          label="Descrição (opcional)"
          name="description"
          rows={3}
          maxLength={500}
          defaultValue={
            state.values?.description ?? defaultValues?.description ?? ""
          }
          error={state.fieldErrors?.description}
        />
      )}
      <FormMessage state={state} />
      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>
          Cancelar
        </DialogClose>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Salvando…" : submitLabel}
        </Button>
      </DialogFooter>
    </form>
  )
}
