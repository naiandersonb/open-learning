import { BrandMark } from "@/components/brand-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserMenu } from "@/components/user-menu"
import type { CurrentUser } from "@/lib/auth/session"

/** Acompanha a largura da página: a da home ou, dentro de uma trilha, a do `CourseShell`. */
export function AppHeader({ user }: { user: CurrentUser }) {
  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="mx-auto flex h-header w-full max-w-home items-center justify-between border-b px-4 pt-0.5 group-has-data-[slot=course-shell]/app:max-w-frame max-lg:group-has-data-[slot=course-shell]/app:border-x-0 sm:border-x sm:pr-3.75 sm:pl-7.25 dark:sm:pl-3.75">
        <BrandMark />
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <UserMenu name={user.name} email={user.email} />
        </div>
      </div>
    </header>
  )
}
