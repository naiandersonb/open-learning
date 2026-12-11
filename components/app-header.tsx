import Link from "next/link"

import { BrandMark } from "@/components/brand-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserMenu } from "@/components/user-menu"
import type { CurrentUser } from "@/lib/auth/session"

export function AppHeader({ user }: { user: CurrentUser }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-screen-2xl items-center gap-6 px-4 sm:px-6">
        <BrandMark />
        <nav
          aria-label="Principal"
          className="ml-auto flex items-center gap-2 sm:gap-3"
        >
          <Link
            href="/"
            className="hidden px-2 py-1 text-sm text-muted-foreground hover:text-foreground sm:inline"
          >
            Minhas trilhas
          </Link>
          <ThemeToggle />
          <UserMenu name={user.name} email={user.email} />
        </nav>
      </div>
    </header>
  )
}
