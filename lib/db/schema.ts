import { relations } from "drizzle-orm"
import {
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core"

import type { LessonDocument } from "@/lib/lessons/content"
import { DEFAULT_TRAIL_COLOR, TRAIL_COLORS } from "@/lib/trails/colors"

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
}

export const trails = pgTable(
  "trails",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull(),
    title: text("title").notNull(),
    description: text("description"),
    color: text("color", { enum: TRAIL_COLORS })
      .notNull()
      .default(DEFAULT_TRAIL_COLOR),
    ...timestamps,
  },
  (table) => [index("trails_owner_idx").on(table.ownerId)]
)

export const trailModules = pgTable(
  "trail_modules",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    trailId: uuid("trail_id")
      .notNull()
      .references(() => trails.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    position: integer("position").notNull(),
    ...timestamps,
  },
  (table) => [index("trail_modules_trail_idx").on(table.trailId)]
)

export const lessons = pgTable(
  "lessons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    moduleId: uuid("module_id")
      .notNull()
      .references(() => trailModules.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    position: integer("position").notNull(),
    content: jsonb("content").$type<LessonDocument>(),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    ...timestamps,
  },
  (table) => [index("lessons_module_idx").on(table.moduleId)]
)

export const trailsRelations = relations(trails, ({ many }) => ({
  modules: many(trailModules),
}))

export const trailModulesRelations = relations(
  trailModules,
  ({ one, many }) => ({
    trail: one(trails, {
      fields: [trailModules.trailId],
      references: [trails.id],
    }),
    lessons: many(lessons),
  })
)

export const lessonsRelations = relations(lessons, ({ one }) => ({
  module: one(trailModules, {
    fields: [lessons.moduleId],
    references: [trailModules.id],
  }),
}))
