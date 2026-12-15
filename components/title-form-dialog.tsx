"use client"

import { useActionState, useEffect } from "react"

import { FormField } from "@/components/form-field"
import { FormMessage } from "@/components/form-message"
import { useTrailColor } from "@/components/trails/trail-color-scope"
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

export type TitleFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  heading: string
  description?: string
  titleLabel: string
  submitLabel: string
  action: FormAction
  defaultTitle?: string
  renderFields?: (state: FormState) => React.ReactNode
}

export function TitleFormDialog(props: TitleFormDialogProps) {
  const trailColor = useTrailColor()

  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent data-trail-color={trailColor}>
        {props.open && <TitleForm {...props} />}
      </DialogContent>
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
  defaultTitle,
  renderFields,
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
        defaultValue={state.values?.title ?? defaultTitle}
        error={state.fieldErrors?.title}
      />
      {renderFields?.(state)}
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
