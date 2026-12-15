type AuthFailure = {
  status?: number
  code?: string
}

export function describeAuthFailure(error: AuthFailure): string {
  if (error.code?.startsWith("USER_ALREADY_EXISTS")) {
    return "Já existe uma conta com este e-mail."
  }
  if (error.status === 401 || error.code === "INVALID_EMAIL_OR_PASSWORD") {
    return "E-mail ou senha incorretos."
  }
  if (error.code?.startsWith("NETWORK_")) {
    return "Não foi possível falar com o serviço de login. Tente de novo em instantes."
  }
  return "Não foi possível entrar agora. Tente de novo."
}

/** Traduz o `error` que o Neon Auth põe na URL quando o login com o Google falha. */
export function describeGoogleCallbackError(code: string): string {
  if (code === "access_denied") return "O login com o Google foi cancelado."
  if (code === "account_not_linked") {
    return "Já existe uma conta com este e-mail. Entre com e-mail e senha."
  }
  return "Não foi possível entrar com o Google. Tente de novo."
}
