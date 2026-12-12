const express = require("express");
const { authenticateToken, authorizeRoles } = require("../middlewares/auth");
const { getProfile, listUsers, deleteUser } = require("../controllers/user.controller");
const router = express.Router();

/**
 * @swagger
 * /perfil:
 *   get:
 *     summary: Consultar o próprio perfil
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dados públicos do usuário autenticado.
 *       401:
 *         description: Token ausente, inválido ou expirado.
 */
router.get("/perfil", authenticateToken, getProfile);

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Listar usuários (somente admin)
 *     tags: [Administração]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuários sem hashes de senha.
 *       403:
 *         description: Perfil sem permissão.
 */
router.get("/", authenticateToken, authorizeRoles("admin"), listUsers);

/**
 * @swagger
 * /usuarios/{id}:
 *   delete:
 *     summary: Excluir usuário (somente admin)
 *     tags: [Administração]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuário removido.
 *       403:
 *         description: Perfil sem permissão.
 *       404:
 *         description: Usuário não encontrado.
 */
router.delete("/:id", authenticateToken, authorizeRoles("admin"), deleteUser);

module.exports = router;