import type { FormState } from "@/lib/form-state"

export function FormMessage({ state }: { state: FormState }) {
  if (!state.message) return null

  return (
    <p
      role={state.status === "error" ? "alert" : "status"}
      className={
        state.status === "error"
          ? "border border-destructive bg-destructive/10 px-3 py-2 text-sm text-destructive"
          : "border border-state-done bg-state-done/15 px-3 py-2 text-sm"
      }
    >
      {state.message}
    </p>
  )
}
