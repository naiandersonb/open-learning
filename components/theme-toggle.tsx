"use client"

import { useTheme } from "next-themes"

import SwitchButton from "@/components/kokonutui/switch-button"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** O tema novo se abre em círculo a partir do botão. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <SwitchButton
      aria-label="Tema escuro"
      icon={<ThemeIcon />}
      showLabel={false}
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      onThemeChange={setTheme}
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon-sm" }),
        "bg-transparent text-muted-foreground shadow-none hover:border-transparent dark:border-transparent dark:bg-transparent dark:text-muted-foreground dark:hover:border-transparent",
        "active:bg-muted dark:active:bg-muted/50",
        "focus-visible:ring-0 focus-visible:ring-offset-0"
      )}
    />
  )
}

/** Sol com meia-lua, o mesmo nos dois temas. */
function ThemeIcon() {
  return (
    <svg
      aria-hidden
      viewBox="1339.68 17.68 19.64 19.64"
      fill="currentColor"
      className="size-[19.64px]"
    >
      <path d="M1348.52 34.3719H1350.48V37.317H1348.52V34.3719ZM1348.52 17.6829H1350.48V20.628H1348.52V17.6829ZM1339.68 26.5182H1342.63V28.4816H1339.68V26.5182ZM1356.37 26.5182H1359.32V28.4816H1356.37V26.5182ZM1343.94 31.6624L1342.9 32.703L1341.86 33.7436L1342.56 34.4406L1343.26 35.1376L1344.3 34.097L1345.34 33.0564L1344.64 32.3594L1343.94 31.6624ZM1355.06 23.3375L1356.1 22.2969L1357.14 21.2563L1356.44 20.5593L1355.74 19.8623L1354.7 20.9029L1353.66 21.9435L1354.36 22.6405L1355.06 23.3375ZM1343.94 23.3375L1344.64 22.6405L1345.34 21.9435L1344.3 20.9029L1343.26 19.8623L1342.56 20.5593L1341.86 21.2563L1342.9 22.2969L1343.94 23.3375ZM1355.06 31.6624L1354.36 32.3594L1353.66 33.0564L1354.7 34.097L1355.74 35.1376L1356.44 34.4406L1357.14 33.7436L1356.1 32.703L1355.06 31.6624ZM1349.5 22.5914C1349.3 22.5914 1349.11 22.6307 1348.92 22.6503H1348.91C1346.49 22.9448 1344.6 24.9966 1344.6 27.4999C1344.6 30.2094 1346.8 32.4085 1349.51 32.4085C1352.22 32.4085 1354.42 30.2094 1354.42 27.4999C1354.42 24.7904 1352.22 22.5914 1349.51 22.5914H1349.5ZM1349.5 30.4451C1347.88 30.4451 1346.56 29.1198 1346.56 27.4999C1346.56 26.2139 1347.39 25.134 1348.54 24.7315C1348.57 25.9729 1349.08 27.1539 1349.96 28.0301C1350.41 28.4816 1350.93 28.8351 1351.52 29.0805C1351.65 29.1296 1351.78 29.159 1351.91 29.1983C1351.64 29.5839 1351.28 29.8986 1350.86 30.1157C1350.44 30.3328 1349.98 30.4458 1349.51 30.4451H1349.5Z" />
    </svg>
  )
}
