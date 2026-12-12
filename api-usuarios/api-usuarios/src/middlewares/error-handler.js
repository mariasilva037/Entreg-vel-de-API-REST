const { AppError } = require("../errors/app-error");

function errorHandler(err, req, res, next) {
  // Erro de JSON malformado gerado pelo express.json().
  const isMalformedJson =
    err instanceof SyntaxError && err.status === 400 && "body" in err;

  let status = 500;
  let error = "INTERNAL_SERVER_ERROR";
  let message = "Erro interno no servidor. Tente novamente mais tarde.";
  let details = [];

  if (isMalformedJson) {
    status = 400;
    error = "INVALID_JSON";
    message = "O corpo da requisição contém um JSON inválido.";
  } else if (err instanceof AppError) {
    status = err.status;
    error = err.error;
    message = err.message;
    details = err.details || [];
  }

  if (status >= 500) {
    // Stack trace fica somente nos logs do servidor, nunca na resposta.
    console.error("[ERRO 500]", {
      message: err.message,
      stack: err.stack,
      path: req.originalUrl,
      method: req.method
    });
  }

  return res.status(status).json({
    status,
    error,
    message,
    details,
    timestamp: new Date().toISOString()
  });
}

module.exports = { errorHandler };