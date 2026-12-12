const Database = require("better-sqlite3");
const path = require("path");

const dbFile = process.env.DB_FILE || path.join(process.cwd(), "database.sqlite");
const db = new Database(dbFile);

db.pragma("foreign_keys = ON");
db.exec(`
  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    senha_hash TEXT NOT NULL,
    perfil TEXT NOT NULL DEFAULT 'comum'
      CHECK (perfil IN ('comum', 'admin')),
    criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

module.exports = db;