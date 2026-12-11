import "server-only"

import { neon } from "@neondatabase/serverless"
import { drizzle } from "drizzle-orm/neon-http"

import * as schema from "./schema"

function requireDatabaseUrl() {
  const url = process.env.DATABASE_URL
  if (!url) {
    throw new Error("DATABASE_URL não configurada. Veja .env.example.")
  }
  return url
}

export const db = drizzle(neon(requireDatabaseUrl()), { schema })
