const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/database");
const { AppError } = require("../errors/app-error");

function register(req, res, next) {
  try {
    const { nome, email, senha } = req.body || {};
    if (typeof nome !== "string" || nome.trim().length < 2 ||
        typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        typeof senha !== "string" || senha.length < 8) {
      throw new AppError(400, "VALIDATION_ERROR",
        "Informe nome válido, e-mail válido e senha com pelo menos 8 caracteres.");
    }

    const senhaHash = bcrypt.hashSync(senha, 12);
    const result = db.prepare(
      "INSERT INTO usuarios (nome, email, senha_hash, perfil) VALUES (?, ?, ?, 'comum')"
    ).run(nome.trim(), email.trim().toLowerCase(), senhaHash);

    const usuario = db.prepare(
      "SELECT id, nome, email, perfil, criado_em FROM usuarios WHERE id = ?"
    ).get(result.lastInsertRowid);

    return res.status(201).json({
      status: 201,
      message: "Usuário registrado com sucesso.",
      data: usuario
    });
  } catch (error) {
    next(error);
  }
}

function login(req, res, next) {
  try {
    const { email, senha } = req.body || {};
    if (typeof email !== "string" || typeof senha !== "string") {
      throw new AppError(400, "VALIDATION_ERROR", "Informe e-mail e senha.");
    }

    const usuario = db.prepare(
      "SELECT id, nome, email, senha_hash, perfil FROM usuarios WHERE email = ? COLLATE NOCASE"
    ).get(email.trim());

    if (!usuario || !bcrypt.compareSync(senha, usuario.senha_hash)) {
      throw new AppError(401, "INVALID_CREDENTIALS", "E-mail ou senha incorretos.");
    }

    const token = jwt.sign(
      { perfil: usuario.perfil },
      process.env.JWT_SECRET,
      { subject: String(usuario.id), expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    return res.json({
      status: 200,
      message: "Login realizado com sucesso.",
      data: {
        token,
        tokenType: "Bearer",
        expiresIn: process.env.JWT_EXPIRES_IN || "1h",
        usuario: {
          id: usuario.id,
          nome: usuario.nome,
          email: usuario.email,
          perfil: usuario.perfil
        }
      }
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { register, login };