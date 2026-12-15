"use client"

import { useTheme } from "next-themes"

import SwitchButton from "@/components/kokonutui/switch-button"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** O tema novo se abre em círculo a partir do botão, e o sol vira lua. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <SwitchButton
      aria-label="Tema escuro"
      showLabel={false}
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      onThemeChange={setTheme}
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon-sm" }),
        "bg-transparent text-foreground shadow-none hover:border-transparent dark:border-transparent dark:bg-transparent dark:text-foreground dark:hover:border-transparent",
        "active:bg-muted dark:active:bg-muted/50",
        "focus-visible:ring-0 focus-visible:ring-offset-0",
        "[&_svg:not([class*='size-'])]:size-4.5"
      )}
    />
  )
}
