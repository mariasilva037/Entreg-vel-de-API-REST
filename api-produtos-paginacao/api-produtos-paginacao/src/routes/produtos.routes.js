const express = require("express");
const { listarProdutos } = require("../controllers/produtos.controller");
const router = express.Router();

router.get("/", listarProdutos);

module.exports = router;