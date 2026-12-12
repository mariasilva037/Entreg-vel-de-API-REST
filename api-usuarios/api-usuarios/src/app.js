const express = require("express");
const usuariosRoutes = require("./routes/usuarios.routes");
const { errorHandler } = require("./middlewares/error-handler");
const { AppError } = require("./errors/app-error");

const app = express();

app.use(express.json());
app.use("/usuarios", usuariosRoutes);

app.use((req, res, next) => {
  next(new AppError(404, "ROUTE_NOT_FOUND", "A rota solicitada não foi encontrada."));
});

// Deve ser o último middleware da aplicação.
app.use(errorHandler);

module.exports = app;