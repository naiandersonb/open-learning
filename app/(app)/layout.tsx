import { AppHeader } from "@/components/app-header"
import { requireUser } from "@/lib/auth/session"

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await requireUser()

  return (
    <div className="group/app flex min-h-svh flex-col">
      <AppHeader user={user} />
      {children}
    </div>
  )
}
