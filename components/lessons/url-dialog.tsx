"use client"

import { useState } from "react"

import { FormField } from "@/components/form-field"
import { useTrailColor } from "@/components/trails/trail-color-scope"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export type UrlDialogSubmit = { url: string; label: string }

type UrlDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  heading: string
  urlLabel: string
  placeholder: string
  invalidMessage: string
  isValid: (url: string) => boolean
  askLabel?: boolean
  onSubmit: (value: UrlDialogSubmit) => void
}

export function UrlDialog(props: UrlDialogProps) {
  const trailColor = useTrailColor()

  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent data-trail-color={trailColor}>
        {props.open && <UrlForm {...props} />}
      </DialogContent>
    </Dialog>
  )
}

function UrlForm({
  onOpenChange,
  heading,
  urlLabel,
  placeholder,
  invalidMessage,
  isValid,
  askLabel,
  onSubmit,
}: UrlDialogProps) {
  const [error, setError] = useState<string>()

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const url = String(data.get("url") ?? "").trim()
    if (!isValid(url)) {
      setError(invalidMessage)
      return
    }
    onSubmit({ url, label: String(data.get("label") ?? "").trim() })
    onOpenChange(false)
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-6">
      <DialogHeader>
        <DialogTitle>{heading}</DialogTitle>
      </DialogHeader>
      <FormField
        label={urlLabel}
        name="url"
        type="url"
        inputMode="url"
        placeholder={placeholder}
        autoFocus
        required
        error={error}
      />
      {askLabel && <FormField label="Texto do link (opcional)" name="label" />}
      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>
          Cancelar
        </DialogClose>
        <Button type="submit">Inserir</Button>
      </DialogFooter>
    </form>
  )
}
