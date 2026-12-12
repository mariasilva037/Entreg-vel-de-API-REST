const { AppError } = require("../errors/app-error");

function errorHandler(err, req, res, next) {
  let status = 500;
  let code = "INTERNAL_SERVER_ERROR";
  let message = "Erro interno no servidor. Tente novamente mais tarde.";

  if (err instanceof AppError) {
    status = err.status;
    code = err.code;
    message = err.message;
  } else if (err && err.code === "SQLITE_CONSTRAINT_UNIQUE") {
    status = 409;
    code = "EMAIL_ALREADY_EXISTS";
    message = "Já existe um usuário cadastrado com este e-mail.";
  }

  if (status >= 500) {
    console.error("[ERRO 500]", {
      message: err.message,
      stack: err.stack,
      path: req.originalUrl,
      method: req.method
    });
  }

  res.status(status).json({
    status,
    error: code,
    message,
    timestamp: new Date().toISOString()
  });
}
module.exports = { errorHandler };