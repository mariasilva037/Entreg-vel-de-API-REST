const { z } = require("zod");

const usuarioSchema = z.object({
  nome: z.string()
    .trim()
    .min(2, "O nome deve ter pelo menos 2 caracteres."),
  email: z.string()
    .trim()
    .email("O formato do e-mail está incorreto.")
    .transform((email) => email.toLowerCase()),
  idade: z.number({
    invalid_type_error: "A idade deve ser um número."
  })
    .int("A idade deve ser um número inteiro.")
    .positive("A idade deve ser maior que zero.")
}).strict();

module.exports = { usuarioSchema };