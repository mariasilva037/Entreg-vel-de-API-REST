# Documentação Complementar — Banco de Dados

## 1. Visão geral

O projeto utiliza SQLite com a biblioteca `better-sqlite3`. O arquivo físico do banco é `database.sqlite` (criado automaticamente na primeira execução) e não deve ser enviado ao GitHub. O script de inicialização cria a tabela `usuarios` caso ela ainda não exista.

## 2. Modelo lógico

A tabela `usuarios` armazena as credenciais e os dados básicos de cada conta.

| Campo | Tipo SQLite | Restrições | Descrição |
|---|---|---|---|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | Identificador único |
| nome | TEXT | NOT NULL | Nome do usuário |
| email | TEXT | NOT NULL, UNIQUE | E-mail único, sem diferenciar maiúsculas/minúsculas |
| senha_hash | TEXT | NOT NULL | Hash Bcrypt; nunca armazenar senha original |
| perfil | TEXT | NOT NULL, DEFAULT 'comum', CHECK | Perfil `comum` ou `admin` |
| criado_em | TEXT | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Data de criação |

## 3. DDL — criação da tabela

```sql
CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  senha_hash TEXT NOT NULL,
  perfil TEXT NOT NULL DEFAULT 'comum'
    CHECK (perfil IN ('comum', 'admin')),
  criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

## 4. Regras e integridade

- `id` é a chave primária.
- `email` possui restrição de unicidade. A aplicação também normaliza o e-mail para minúsculas.
- `senha_hash` guarda o resultado de Bcrypt com fator de custo 12. A senha original nunca é retornada pela API.
- `perfil` aceita somente `comum` ou `admin`.
- O cadastro público sempre cria usuários com perfil `comum`. Não é permitido escolher `admin` no corpo do registro.
- A criação inicial de administrador é feita por script local e variáveis de ambiente, não por uma rota pública.
- Consultas de leitura retornam apenas campos públicos.

## 5. Consultas SQL principais

```sql
-- Verificar usuário pelo e-mail durante o login
SELECT id, nome, email, senha_hash, perfil
FROM usuarios
WHERE email = ? COLLATE NOCASE;

-- Consultar perfil sem expor o hash
SELECT id, nome, email, perfil, criado_em
FROM usuarios
WHERE id = ?;

-- Listar usuários sem credenciais
SELECT id, nome, email, perfil, criado_em
FROM usuarios
ORDER BY id;

-- Excluir usuário
DELETE FROM usuarios WHERE id = ?;
```

## 6. Relacionamento

A versão atual possui somente a entidade/tabela `usuarios`, portanto não há relacionamento entre tabelas. O campo `perfil` é um atributo de domínio com valores controlados. Em uma evolução do sistema, perfis e permissões podem ser normalizados em tabelas próprias (`perfis`, `permissoes` e tabelas associativas).

## 7. Backup e produção

SQLite é adequado para demonstração e aplicações pequenas. Em ambientes com alta concorrência ou múltiplas instâncias, avalie PostgreSQL ou outro banco servidor. Em produção, também são necessários backup, controle de acesso ao arquivo, HTTPS, rotação de segredos e monitoramento.
