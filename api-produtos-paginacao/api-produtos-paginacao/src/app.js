const express = require("express");
const produtosRoutes = require("./routes/produtos.routes");
const app = express();

app.use(express.json());
app.use("/produtos", produtosRoutes);
app.use((req, res) => {
  res.status(404).json({
    error: "ROUTE_NOT_FOUND",
    message: "A rota solicitada não foi encontrada."
  });
});
app.use((err, req, res, next) => {
  console.error("[ERRO]", err);
  res.status(500).json({
    error: "INTERNAL_SERVER_ERROR",
    message: "Erro interno no servidor."
  });
});
module.exports = app;