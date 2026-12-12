"use client"

import { Drawer } from "@base-ui/react/drawer"
import { PanelLeftIcon } from "lucide-react"
import { useEffect } from "react"

import { useTrailColor } from "@/components/trails/trail-color-scope"
import { Button } from "@/components/ui/button"

/** Mesmo ponto do `lg` do Tailwind, em que a barra lateral fixa substitui o drawer. */
const DESKTOP_QUERY = "(min-width: 64rem)"

/**
 * Conteúdo da trilha em telas pequenas. Abre pela esquerda e fecha arrastando, com a
 * animação do Smooth Drawer, da Kokonut UI (MIT): https://kokonutui.com/docs/navigation/smooth-drawer
 *
 * O painel tem 3rem a mais, escondidos fora da tela, para não abrir uma fresta
 * quando é puxado além do limite.
 */
export function CourseDrawer({
  open,
  onOpenChange,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}) {
  const trailColor = useTrailColor()

  useEffect(() => {
    if (!open) return
    // Aberto, o drawer trava a rolagem da página; em tela grande ele some e ela ficaria presa.
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const closeOnDesktop = () => desktop.matches && onOpenChange(false)
    desktop.addEventListener("change", closeOnDesktop)
    return () => desktop.removeEventListener("change", closeOnDesktop)
  }, [open, onOpenChange])

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} swipeDirection="left">
      <Drawer.Trigger
        render={
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Mostrar ou ocultar o conteúdo da trilha"
            className="aria-expanded:not-hover:bg-transparent lg:hidden"
          />
        }
      >
        <PanelLeftIcon />
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-50 bg-black/50 opacity-[calc(1-var(--drawer-swipe-progress))] transition-opacity duration-500 ease-drawer data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:opacity-0 data-swiping:duration-0 lg:hidden" />
        {/*
          O conteúdo esmaece junto com o dedo. O Base UI só informa o progresso do arraste ao
          fundo, e a distância não é herdada; por isso o painel calcula a opacidade, e
          tan(atan2()) divide a distância pela largura visível.
        */}
        <Drawer.Viewport className="fixed inset-0 z-50 flex lg:hidden">
          <Drawer.Popup
            data-trail-color={trailColor}
            className="group/drawer -ml-12 h-full w-92 max-w-full transform-[translateX(var(--drawer-swipe-movement-x))] touch-auto overflow-y-auto overscroll-contain border-r bg-sidebar pl-12 text-sidebar-foreground transition-transform duration-500 ease-drawer outline-none [--content-opacity:calc(1+tan(atan2(var(--drawer-swipe-movement-x),20rem)))] data-ending-style:transform-[translateX(calc(-100%+3rem))] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:transform-[translateX(calc(-100%+3rem))] data-swiping:duration-0 data-swiping:select-none motion-reduce:transition-none"
          >
            <Drawer.Title className="sr-only">Conteúdo da trilha</Drawer.Title>
            <Drawer.Content className="opacity-(--content-opacity) transition-[opacity,translate] duration-500 ease-drawer group-data-ending-style/drawer:opacity-0 group-data-starting-style/drawer:-translate-x-3 group-data-starting-style/drawer:opacity-0 group-data-swiping/drawer:duration-0 motion-reduce:transition-none">
              {children}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
