require("dotenv").config();
const bcrypt = require("bcryptjs");
const db = require("../src/config/database");

const nome = process.env.ADMIN_NAME;
const email = process.env.ADMIN_EMAIL;
const senha = process.env.ADMIN_PASSWORD;

if (!nome || !email || !senha || senha.length < 12) {
  console.error("Configure ADMIN_NAME, ADMIN_EMAIL e ADMIN_PASSWORD (mínimo 12 caracteres) no .env.");
  process.exit(1);
}

const existente = db.prepare("SELECT id FROM usuarios WHERE email = ? COLLATE NOCASE").get(email);
if (existente) {
  console.log("Já existe um usuário com esse e-mail.");
  process.exit(0);
}

const hash = bcrypt.hashSync(senha, 12);
db.prepare(
  "INSERT INTO usuarios (nome, email, senha_hash, perfil) VALUES (?, ?, ?, 'admin')"
).run(nome, email.toLowerCase(), hash);

console.log(`Administrador criado: ${email}`);
