"use client"

import { PanelLeftIcon } from "lucide-react"
import { usePathname } from "next/navigation"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function CourseShell({
  sidebar,
  children,
}: {
  sidebar: React.ReactNode
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const pathname = usePathname()
  const [mobileOpenedAt, setMobileOpenedAt] = useState<string | null>(null)
  const mobileOpen = mobileOpenedAt === pathname
  const setMobileOpen = (open: boolean) =>
    setMobileOpenedAt(open ? pathname : null)

  return (
    <div className="relative mx-auto flex w-full max-w-frame flex-1 lg:border-x">
      <aside
        id="course-sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-80 overflow-y-auto border-r bg-sidebar text-sidebar-foreground transition-transform lg:sticky lg:top-16 lg:z-0 lg:h-[calc(100svh-4rem)] lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          !sidebarOpen && "lg:hidden"
        )}
      >
        {sidebar}
      </aside>
      {mobileOpen && (
        <div
          aria-hidden
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div className="min-w-0 flex-1">
        <div className="sticky top-16 z-30 flex h-14 items-center border-b bg-background px-4 sm:px-6 lg:px-10">
          <Button
            variant="outline"
            size="icon-sm"
            aria-controls="course-sidebar"
            aria-expanded={mobileOpen}
            aria-label="Mostrar ou ocultar o conteúdo da trilha"
            className="aria-expanded:not-hover:bg-transparent lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <PanelLeftIcon />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            aria-controls="course-sidebar"
            aria-expanded={sidebarOpen}
            aria-label="Mostrar ou ocultar o conteúdo da trilha"
            className="hidden aria-expanded:not-hover:bg-transparent lg:inline-flex"
            onClick={() => setSidebarOpen((open) => !open)}
          >
            <PanelLeftIcon />
          </Button>
        </div>
        {children}
      </div>
    </div>
  )
}
