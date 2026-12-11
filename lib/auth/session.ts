import "server-only"

import { redirect } from "next/navigation"
import { connection } from "next/server"

import { auth } from "./server"

export type CurrentUser = {
  id: string
  name: string
  email: string
  image?: string | null
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  await connection()
  const { data } = await auth.getSession()
  return data?.user ?? null
}

export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser()
  if (!user) redirect("/login")
  return user
}
