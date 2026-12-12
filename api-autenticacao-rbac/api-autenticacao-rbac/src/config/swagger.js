const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "API de Usuários — Autenticação e RBAC",
      version: "1.0.0",
      description: "API didática com cadastro, login JWT, perfis de acesso e documentação OpenAPI."
    },
    servers: [{ url: "http://localhost:3000", description: "Ambiente local" }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Informe somente o token JWT recebido no login."
        }
      },
      schemas: {
        RegisterInput: {
          type: "object",
          required: ["nome", "email", "senha"],
          properties: {
            nome: { type: "string", example: "Ana Souza" },
            email: { type: "string", format: "email", example: "ana@email.com" },
            senha: { type: "string", minLength: 8, example: "SenhaForte123!" }
          }
        },
        LoginInput: {
          type: "object",
          required: ["email", "senha"],
          properties: {
            email: { type: "string", format: "email", example: "ana@email.com" },
            senha: { type: "string", example: "SenhaForte123!" }
          }
        },
        ErrorResponse: {
          type: "object",
          properties: {
            status: { type: "integer", example: 401 },
            error: { type: "string", example: "INVALID_TOKEN" },
            message: { type: "string", example: "Token inválido ou expirado." },
            timestamp: { type: "string", format: "date-time" }
          }
        }
      }
    }
  },
  apis: ["./src/routes/*.js"]
};

module.exports = swaggerJSDoc(options);