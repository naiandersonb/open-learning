import { cn } from "cn"

/** Segue o `docs-badge` do laravel.com: mono, canto reto e borda fina. */
function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-block border border-badge-border bg-badge px-1.5 py-0.5 font-mono text-[0.6875rem] leading-[1.2] text-badge-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Badge }
