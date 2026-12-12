const jwt = require("jsonwebtoken");
const { AppError } = require("../errors/app-error");

function authenticateToken(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return next(new AppError(401, "TOKEN_REQUIRED", "É necessário informar um token Bearer."));
  }

  const token = header.slice(7);
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.sub, perfil: payload.perfil };
    next();
  } catch (error) {
    return next(new AppError(401, "INVALID_TOKEN", "Token inválido ou expirado."));
  }
}

function authorizeRoles(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.perfil)) {
      return next(new AppError(403, "FORBIDDEN", "Você não tem permissão para realizar esta ação."));
    }
    next();
  };
}

module.exports = { authenticateToken, authorizeRoles };