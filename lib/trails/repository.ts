import "server-only"

import { cache } from "react"
import { and, asc, desc, eq, sql } from "drizzle-orm"

import { db } from "@/lib/db/client"
import { lessons, trailModules, trails } from "@/lib/db/schema"
import type { LessonDocument } from "@/lib/lessons/content"

import type { TrailColor } from "./colors"
import type { TrailInput } from "./validation"

export type TrailSummary = {
  id: string
  title: string
  description: string | null
  color: TrailColor
  modules: { lessons: { completed: boolean }[] }[]
}

export type TrailOutline = {
  id: string
  title: string
  description: string | null
  color: TrailColor
  modules: {
    id: string
    title: string
    lessons: { id: string; title: string; completed: boolean }[]
  }[]
}

export type LessonDetail = {
  id: string
  title: string
  content: LessonDocument | null
  completed: boolean
  moduleId: string
  moduleTitle: string
  trailId: string
}

const inCourseOrder = {
  modules: [asc(trailModules.position), asc(trailModules.createdAt)],
  lessons: [asc(lessons.position), asc(lessons.createdAt)],
}

export async function listTrailSummaries(
  ownerId: string
): Promise<TrailSummary[]> {
  const rows = await db.query.trails.findMany({
    columns: { id: true, title: true, description: true, color: true },
    where: eq(trails.ownerId, ownerId),
    orderBy: desc(trails.updatedAt),
    with: {
      modules: {
        columns: {},
        orderBy: inCourseOrder.modules,
        with: {
          lessons: {
            columns: { completedAt: true },
            orderBy: inCourseOrder.lessons,
          },
        },
      },
    },
  })

  return rows.map((trail) => ({
    ...trail,
    modules: trail.modules.map((module) => ({
      lessons: module.lessons.map(({ completedAt }) => ({
        completed: completedAt !== null,
      })),
    })),
  }))
}

export const getTrailOutline = cache(async function getTrailOutline(
  ownerId: string,
  trailId: string
): Promise<TrailOutline | null> {
  const trail = await db.query.trails.findFirst({
    columns: { id: true, title: true, description: true, color: true },
    where: and(eq(trails.id, trailId), eq(trails.ownerId, ownerId)),
    with: {
      modules: {
        columns: { id: true, title: true },
        orderBy: inCourseOrder.modules,
        with: {
          lessons: {
            columns: { id: true, title: true, completedAt: true },
            orderBy: inCourseOrder.lessons,
          },
        },
      },
    },
  })
  if (!trail) return null

  return {
    ...trail,
    modules: trail.modules.map((module) => ({
      ...module,
      lessons: module.lessons.map(({ completedAt, ...lesson }) => ({
        ...lesson,
        completed: completedAt !== null,
      })),
    })),
  }
})

export async function createTrail(ownerId: string, input: TrailInput) {
  const [trail] = await db
    .insert(trails)
    .values({ ownerId, ...input })
    .returning({ id: trails.id })
  return trail.id
}

export async function updateTrail(
  ownerId: string,
  trailId: string,
  input: TrailInput
) {
  const updated = await db
    .update(trails)
    .set(input)
    .where(and(eq(trails.id, trailId), eq(trails.ownerId, ownerId)))
    .returning({ id: trails.id })
  return updated.length > 0
}

export async function deleteTrail(ownerId: string, trailId: string) {
  const deleted = await db
    .delete(trails)
    .where(and(eq(trails.id, trailId), eq(trails.ownerId, ownerId)))
    .returning({ id: trails.id })
  return deleted.length > 0
}

async function ownsTrail(ownerId: string, trailId: string) {
  const [row] = await db
    .select({ id: trails.id })
    .from(trails)
    .where(and(eq(trails.id, trailId), eq(trails.ownerId, ownerId)))
  return Boolean(row)
}

async function findOwnedModule(ownerId: string, moduleId: string) {
  const [row] = await db
    .select({ id: trailModules.id, trailId: trailModules.trailId })
    .from(trailModules)
    .innerJoin(trails, eq(trails.id, trailModules.trailId))
    .where(and(eq(trailModules.id, moduleId), eq(trails.ownerId, ownerId)))
  return row ?? null
}

async function touchTrail(trailId: string) {
  await db
    .update(trails)
    .set({ updatedAt: new Date() })
    .where(eq(trails.id, trailId))
}

export async function createModule(
  ownerId: string,
  trailId: string,
  title: string
) {
  if (!(await ownsTrail(ownerId, trailId))) return null

  const [created] = await db
    .insert(trailModules)
    .values({
      trailId,
      title,
      position: sql`(select coalesce(max(${trailModules.position}), -1) + 1 from ${trailModules} where ${trailModules.trailId} = ${trailId})`,
    })
    .returning({ id: trailModules.id })
  await touchTrail(trailId)
  return created.id
}

export async function renameModule(
  ownerId: string,
  moduleId: string,
  title: string
) {
  const owned = await findOwnedModule(ownerId, moduleId)
  if (!owned) return null

  await db
    .update(trailModules)
    .set({ title })
    .where(eq(trailModules.id, moduleId))
  return owned.trailId
}

export async function deleteModule(ownerId: string, moduleId: string) {
  const owned = await findOwnedModule(ownerId, moduleId)
  if (!owned) return null

  await db.delete(trailModules).where(eq(trailModules.id, moduleId))
  await touchTrail(owned.trailId)
  return owned.trailId
}

export async function createLesson(
  ownerId: string,
  moduleId: string,
  title: string
) {
  const owned = await findOwnedModule(ownerId, moduleId)
  if (!owned) return null

  const [created] = await db
    .insert(lessons)
    .values({
      moduleId,
      title,
      position: sql`(select coalesce(max(${lessons.position}), -1) + 1 from ${lessons} where ${lessons.moduleId} = ${moduleId})`,
    })
    .returning({ id: lessons.id })
  await touchTrail(owned.trailId)
  return { lessonId: created.id, trailId: owned.trailId }
}

export async function getLesson(
  ownerId: string,
  lessonId: string
): Promise<LessonDetail | null> {
  const [lesson] = await db
    .select({
      id: lessons.id,
      title: lessons.title,
      content: lessons.content,
      completed: sql<boolean>`${lessons.completedAt} is not null`,
      moduleId: trailModules.id,
      moduleTitle: trailModules.title,
      trailId: trails.id,
    })
    .from(lessons)
    .innerJoin(trailModules, eq(trailModules.id, lessons.moduleId))
    .innerJoin(trails, eq(trails.id, trailModules.trailId))
    .where(and(eq(lessons.id, lessonId), eq(trails.ownerId, ownerId)))
  return lesson ?? null
}

export async function updateLesson(
  ownerId: string,
  lessonId: string,
  changes: { title: string; content: LessonDocument }
) {
  const lesson = await getLesson(ownerId, lessonId)
  if (!lesson) return null

  await db.update(lessons).set(changes).where(eq(lessons.id, lessonId))
  await touchTrail(lesson.trailId)
  return lesson.trailId
}

export async function deleteLesson(ownerId: string, lessonId: string) {
  const lesson = await getLesson(ownerId, lessonId)
  if (!lesson) return null

  await db.delete(lessons).where(eq(lessons.id, lessonId))
  await touchTrail(lesson.trailId)
  return lesson.trailId
}

export async function setLessonCompleted(
  ownerId: string,
  lessonId: string,
  completed: boolean
) {
  const lesson = await getLesson(ownerId, lessonId)
  if (!lesson) return null

  await db
    .update(lessons)
    .set({ completedAt: completed ? new Date() : null })
    .where(eq(lessons.id, lessonId))
  return lesson.trailId
}
