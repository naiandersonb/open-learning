import "server-only"

import { cookies } from "next/headers"

import { auth } from "./server"

/**
 * Começa a conectar o Google à conta da sessão atual e devolve a URL do Google.
 *
 * O SDK do servidor não tem `linkSocial`, por isso a chamada passa pelo handler.
 * Os cookies vêm do `cookies()`, e não dos headers da requisição, para valer a
 * sessão criada na mesma server action.
 */
export async function startGoogleLink(
  origin: string,
  email: string
): Promise<string | null> {
  const cookieStore = await cookies()
  const cookie = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${encodeURIComponent(value)}`)
    .join("; ")

  const response = await auth.handler().POST(
    new Request(new URL("/api/auth/link-social", origin), {
      method: "POST",
      headers: { "content-type": "application/json", origin, cookie },
      body: JSON.stringify({
        provider: "google",
        callbackURL: new URL("/", origin).href,
        errorCallbackURL: new URL("/login", origin).href,
        loginHint: email,
      }),
    }),
    { params: Promise.resolve({ path: ["link-social"] }) }
  )

  const body = await response.json().catch(() => null)
  if (!response.ok || !body?.url) {
    console.error("Falha ao iniciar a conexão com o Google", {
      status: response.status,
      code: body?.code,
    })
    return null
  }
  return body.url
}
