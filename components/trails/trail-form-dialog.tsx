"use client"

import { FormField } from "@/components/form-field"
import {
  TitleFormDialog,
  type TitleFormDialogProps,
} from "@/components/title-form-dialog"
import { DEFAULT_TRAIL_COLOR, type TrailColor } from "@/lib/trails/colors"

import { TrailColorField } from "./trail-color-field"

type TrailFormDialogProps = Omit<
  TitleFormDialogProps,
  "titleLabel" | "defaultTitle" | "renderFields"
> & {
  trail?: { title: string; description: string | null; color: TrailColor }
}

export function TrailFormDialog({ trail, ...dialog }: TrailFormDialogProps) {
  return (
    <TitleFormDialog
      {...dialog}
      titleLabel="Título da trilha"
      defaultTitle={trail?.title}
      renderFields={({ values, fieldErrors }) => (
        <>
          <FormField
            multiline
            label="Descrição (opcional)"
            name="description"
            rows={3}
            maxLength={500}
            defaultValue={values?.description ?? trail?.description ?? ""}
            error={fieldErrors?.description}
          />
          <TrailColorField
            defaultValue={
              (values?.color as TrailColor | undefined) ??
              trail?.color ??
              DEFAULT_TRAIL_COLOR
            }
            error={fieldErrors?.color}
          />
        </>
      )}
    />
  )
}
