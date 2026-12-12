const express = require("express");
const { register, login } = require("../controllers/auth.controller");
const router = express.Router();

/**
 * @swagger
 * /register:
 *   post:
 *     summary: Cadastrar usuário comum
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterInput'
 *     responses:
 *       201:
 *         description: Usuário criado (sem retornar senha).
 *       400:
 *         description: Dados inválidos.
 *       409:
 *         description: E-mail já cadastrado.
 */
router.post("/register", register);

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Autenticar e receber JWT
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginInput'
 *     responses:
 *       200:
 *         description: Token JWT e dados públicos do usuário.
 *       401:
 *         description: Credenciais inválidas.
 */
router.post("/login", login);

module.exports = router;