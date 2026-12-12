const express = require("express");
const { criarUsuario } = require("../controllers/usuarios.controller");

const router = express.Router();

router.post("/", criarUsuario);

module.exports = router;