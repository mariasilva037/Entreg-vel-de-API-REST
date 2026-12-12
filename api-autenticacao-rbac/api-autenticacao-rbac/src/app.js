const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const { errorHandler } = require("./middlewares/error-handler");

const app = express();
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/", authRoutes);
app.use("/usuarios", userRoutes);

app.use((req, res, next) => {
  res.status(404).json({
    status: 404,
    error: "ROUTE_NOT_FOUND",
    message: "A rota solicitada não foi encontrada."
  });
});
app.use(errorHandler);

module.exports = app;