const db = require("../config/database");
const { AppError } = require("../errors/app-error");

function getProfile(req, res, next) {
  try {
    const usuario = db.prepare(
      "SELECT id, nome, email, perfil, criado_em FROM usuarios WHERE id = ?"
    ).get(Number(req.user.id));

    if (!usuario) throw new AppError(404, "USER_NOT_FOUND", "Usuário não encontrado.");
    res.json({ data: usuario });
  } catch (error) {
    next(error);
  }
}

function listUsers(req, res, next) {
  try {
    const usuarios = db.prepare(
      "SELECT id, nome, email, perfil, criado_em FROM usuarios ORDER BY id"
    ).all();
    res.json({ data: usuarios });
  } catch (error) {
    next(error);
  }
}

function deleteUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(400, "INVALID_USER_ID", "O ID informado é inválido.");
    }

    const result = db.prepare("DELETE FROM usuarios WHERE id = ?").run(id);
    if (result.changes === 0) {
      throw new AppError(404, "USER_NOT_FOUND", "Usuário não encontrado.");
    }

    res.status(200).json({ status: 200, message: "Usuário removido com sucesso." });
  } catch (error) {
    next(error);
  }
}

module.exports = { getProfile, listUsers, deleteUser };