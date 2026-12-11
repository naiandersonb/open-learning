import { useId } from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type FieldProps = {
  label: string
  name: string
  error?: string
  hint?: string
}

type InputFieldProps = FieldProps &
  React.ComponentProps<"input"> & { multiline?: false }
type TextareaFieldProps = FieldProps &
  React.ComponentProps<"textarea"> & { multiline: true }

export function FormField(props: InputFieldProps | TextareaFieldProps) {
  const id = useId()
  const { label, error, hint, multiline, ...control } = props
  const messageId = `${id}-message`
  const describedBy = error || hint ? messageId : undefined
  const controlProps = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  }

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {multiline ? (
        <Textarea
          {...(control as React.ComponentProps<"textarea">)}
          {...controlProps}
        />
      ) : (
        <Input
          {...(control as React.ComponentProps<"input">)}
          {...controlProps}
        />
      )}
      {(error || hint) && (
        <p
          id={messageId}
          className={
            error ? "text-xs text-destructive" : "text-xs text-muted-foreground"
          }
        >
          {error ?? hint}
        </p>
      )}
    </div>
  )
}
