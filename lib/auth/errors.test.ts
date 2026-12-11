import { describe, expect, it } from "vitest"

import { describeAuthFailure } from "./errors"

describe("describeAuthFailure", () => {
  it.each([
    [
      { status: 401, code: "INVALID_EMAIL_OR_PASSWORD" },
      "E-mail ou senha incorretos.",
    ],
    [
      { status: 422, code: "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL" },
      "Já existe uma conta com este e-mail.",
    ],
    [
      { status: 0, code: "NETWORK_UNREACHABLE" },
      "Não foi possível falar com o serviço de login. Tente de novo em instantes.",
    ],
    [
      { status: 500, code: "INTERNAL_ERROR" },
      "Não foi possível entrar agora. Tente de novo.",
    ],
  ])("traduz %o", (failure, message) => {
    expect(describeAuthFailure(failure)).toBe(message)
  })
})
