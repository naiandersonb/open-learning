import { notFound } from "next/navigation"

import { CourseShell } from "@/components/course/course-shell"
import { CourseSidebar } from "@/components/course/course-sidebar"
import { RememberTrail } from "@/components/trails/remember-trail"
import { TrailColorScope } from "@/components/trails/trail-color-scope"
import { requireUser } from "@/lib/auth/session"
import { getTrailOutline } from "@/lib/trails/repository"
import { idSchema } from "@/lib/trails/validation"

export default async function TrailLayout({
  children,
  params,
}: LayoutProps<"/trilhas/[trailId]">) {
  const { trailId } = await params
  if (!idSchema.safeParse(trailId).success) notFound()

  const user = await requireUser()
  const outline = await getTrailOutline(user.id, trailId)
  if (!outline) notFound()

  return (
    <TrailColorScope color={outline.color} className="flex flex-1 flex-col">
      <RememberTrail trailId={outline.id} />
      <CourseShell sidebar={<CourseSidebar outline={outline} />}>
        {children}
      </CourseShell>
    </TrailColorScope>
  )
}
