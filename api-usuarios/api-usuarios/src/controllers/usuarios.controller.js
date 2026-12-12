const { usuarioSchema } = require("../schemas/usuario.schema");
const { AppError } = require("../errors/app-error");

// Armazenamento em memória apenas para fins didáticos.
// Os dados são apagados quando o servidor é reiniciado.
const usuarios = [];

function criarUsuario(req, res, next) {
  try {
    const resultado = usuarioSchema.safeParse(req.body);

    if (!resultado.success) {
      const details = resultado.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message
      }));

      return next(new AppError(
        400,
        "VALIDATION_ERROR",
        "Os dados fornecidos são inválidos.",
        details
      ));
    }

    const { nome, email, idade } = resultado.data;
    const emailExiste = usuarios.some((usuario) => usuario.email === email);

    if (emailExiste) {
      return next(new AppError(
        409,
        "USER_ALREADY_EXISTS",
        "Já existe um usuário cadastrado com este e-mail."
      ));
    }

    const usuario = {
      id: usuarios.length + 1,
      nome,
      email,
      idade
    };

    usuarios.push(usuario);

    return res.status(201).json({
      status: 201,
      message: "Usuário cadastrado com sucesso.",
      data: usuario
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { criarUsuario };