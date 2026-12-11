import { notFound } from "next/navigation"

import { CourseShell } from "@/components/course/course-shell"
import { CourseSidebar } from "@/components/course/course-sidebar"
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
    <CourseShell sidebar={<CourseSidebar outline={outline} />}>
      {children}
    </CourseShell>
  )
}
