import { cn } from "@/lib/utils"

/** Anéis concêntricos de borda irregular, pintados com o `--primary` do contexto. */
export function Rings({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute block bg-primary mask-[url(/rings.svg)] mask-contain mask-center mask-no-repeat",
        className
      )}
    />
  )
}
