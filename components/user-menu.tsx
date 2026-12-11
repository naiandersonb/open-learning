"use client"

import { LogOutIcon } from "lucide-react"
import { useTransition } from "react"

import { signOutAction } from "@/app/login/actions"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { trailMonogram } from "@/lib/trails/cover"

export function UserMenu({ name, email }: { name: string; email: string }) {
  const [isSigningOut, startSignOut] = useTransition()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Abrir menu da conta"
        className="outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <Avatar className="size-9 after:hidden">
          <AvatarFallback className="bg-primary font-mono text-xs text-primary-foreground">
            {trailMonogram(name || email)}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="normal-case">
            <span className="block text-sm font-semibold text-foreground">
              {name}
            </span>
            <span className="block text-xs font-normal tracking-normal text-muted-foreground">
              {email}
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          disabled={isSigningOut}
          onClick={() => startSignOut(() => signOutAction())}
        >
          <LogOutIcon />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
