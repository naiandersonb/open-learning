import { z } from "zod"

export const signInSchema = z.object({
  email: z.email("Informe um e-mail válido."),
  password: z.string().min(1, "Informe a senha."),
})

export const signUpSchema = signInSchema.extend({
  name: z.string().trim().min(1, "Informe seu nome."),
  password: z.string().min(8, "A senha precisa de pelo menos 8 caracteres."),
})
