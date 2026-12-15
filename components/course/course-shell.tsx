"use client"

import { PanelLeftIcon } from "lucide-react"
import { usePathname } from "next/navigation"
import { useCallback, useState } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { CourseDrawer } from "./course-drawer"

export function CourseShell({
  sidebar,
  children,
}: {
  sidebar: React.ReactNode
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const pathname = usePathname()
  // Guardar onde abriu faz o drawer fechar sozinho ao navegar.
  const [drawerOpenedAt, setDrawerOpenedAt] = useState<string | null>(null)
  const setDrawerOpen = useCallback(
    (open: boolean) => setDrawerOpenedAt(open ? pathname : null),
    [pathname]
  )

  return (
    <div
      data-slot="course-shell"
      className="relative mx-auto flex w-full max-w-frame flex-1 lg:border-x"
    >
      <aside
        id="course-sidebar"
        inert={!sidebarOpen}
        className={cn(
          "sticky top-header hidden h-[calc(100svh-var(--header-height))] shrink-0 justify-end overflow-hidden transition-[width] duration-500 ease-drawer motion-reduce:transition-none lg:flex",
          sidebarOpen ? "w-80" : "w-0"
        )}
      >
        {/* Largura fixa e alinhado à direita: o painel desliza em vez de espremer o texto. */}
        <div className="h-full w-80 shrink-0 overflow-y-auto border-r bg-sidebar text-sidebar-foreground">
          <div
            className={cn(
              "transition-opacity duration-300 ease-drawer motion-reduce:transition-none",
              !sidebarOpen && "opacity-0"
            )}
          >
            {sidebar}
          </div>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="sticky top-header z-30 flex h-14 items-center border-b bg-background px-4 sm:px-6 lg:px-10">
          <CourseDrawer
            open={drawerOpenedAt === pathname}
            onOpenChange={setDrawerOpen}
          >
            {sidebar}
          </CourseDrawer>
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
