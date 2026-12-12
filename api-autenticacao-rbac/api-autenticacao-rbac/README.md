# API de Autenticação, JWT e Controle de Acesso (RBAC)

Projeto acadêmico desenvolvido como evolução dos exercícios de API REST, agora com persistência em banco de dados, hash de senha, autenticação JWT, autorização por perfil e documentação Swagger/OpenAPI.

## Tecnologias

- Node.js e Express
- SQLite (`better-sqlite3`)
- Bcrypt (`bcryptjs`)
- JSON Web Token (`jsonwebtoken`)
- Swagger UI / OpenAPI 3

## Requisitos

- Node.js 18 ou superior
- npm

## Instalação

```bash
git clone https://github.com/SEU-USUARIO/api-autenticacao-rbac.git
cd api-autenticacao-rbac
npm install
```

Crie seu arquivo de ambiente copiando o exemplo:

```bash
# Windows PowerShell
Copy-Item .env.example .env

# macOS/Linux
cp .env.example .env
```

Edite o `.env` e configure uma chave JWT longa, aleatória e privada. Não compartilhe nem faça commit desse arquivo. Para gerar um segredo aleatório, use `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.

## Criar administrador inicial

Configure `ADMIN_NAME`, `ADMIN_EMAIL` e `ADMIN_PASSWORD` no `.env`. Use uma senha forte com pelo menos 12 caracteres. Depois execute:

```bash
npm run seed:admin
```

O registro público não permite criar um administrador. Esse script é uma rotina local de provisionamento inicial.

## Executar

```bash
npm run dev
```

API: `http://localhost:3000`

Documentação interativa: `http://localhost:3000/api-docs`

## Rotas

| Método | Rota | Acesso |
|---|---|---|
| POST | `/register` | Público |
| POST | `/login` | Público |
| GET | `/perfil` | JWT válido |
| GET | `/usuarios` | JWT + admin |
| DELETE | `/usuarios/:id` | JWT + admin |
| GET | `/api-docs` | Público |

Consulte `docs/rotas-api.md` para exemplos completos de requisições e respostas.

## Teste rápido

1. Cadastre um usuário com `POST /register`:
   ```json
   {
     "nome": "Ana Souza",
     "email": "ana@email.com",
     "senha": "SenhaForte123!"
   }
   ```
2. Faça login com `POST /login`, enviando o mesmo e-mail e senha.
3. Copie o token retornado.
4. Acesse `GET /perfil` com o cabeçalho `Authorization: Bearer SEU_TOKEN`.
5. Para testar as rotas administrativas, crie o admin pelo script `npm run seed:admin`, faça login com as credenciais do `.env` e use o token recebido.
6. No Swagger, clique em **Authorize** e informe o JWT para testar endpoints protegidos.

## Documentação complementar

- `docs/banco-de-dados.md`: modelo de dados, DDL, campos, restrições e consultas SQL.
- `docs/rotas-api.md`: catálogo de endpoints, parâmetros, permissões e códigos HTTP.
- `docs/diagramas.md`: diagramas de caso de uso, classes e atividade em Mermaid.

## Reflexão

### Por que armazenar senhas em texto plano ou criptografia reversível é uma falha grave?

Armazenar senhas em texto plano permite que qualquer pessoa que obtenha acesso indevido ao banco veja imediatamente as credenciais dos usuários. A criptografia reversível também apresenta risco: se a chave de descriptografia for comprometida, as senhas originais podem ser recuperadas. O correto é utilizar uma função de hash própria para senhas, como Bcrypt ou Argon2, com salt e fator de custo adequado. O hash não foi projetado para ser revertido; durante o login, a senha informada é verificada pela função de comparação. Assim, mesmo em caso de vazamento do banco, as senhas não ficam imediatamente expostas. A API nunca deve retornar senha ou hash.

### Por que Swagger/OpenAPI é uma ferramenta de segurança e agilidade?

Swagger/OpenAPI documenta de forma padronizada o contrato da API: rotas, métodos, parâmetros, formatos de entrada e saída, códigos HTTP e requisitos de autenticação. Isso reduz ambiguidades e erros de integração entre frontend e backend. A interface Swagger também permite testar rapidamente as rotas, inclusive as protegidas por JWT, usando o mecanismo Bearer Auth. Dessa forma, facilita a validação dos controles de acesso e ajuda a equipe a identificar problemas durante o desenvolvimento. A documentação não substitui testes de segurança, mas torna o comportamento esperado da API mais claro e verificável.

## Segurança e limitações

- O projeto utiliza Bcrypt com fator de custo 12.
- O JWT contém o ID do usuário (`sub`) e o perfil (`perfil`), com expiração configurável.
- A rota pública de cadastro sempre cria perfil `comum`.
- Rotas administrativas exigem autenticação e perfil `admin`.
- Senhas e hashes não são incluídos nas respostas.
- O `.env` e o arquivo SQLite são ignorados pelo Git.
- Em produção, use HTTPS, segredos fortes e rotacionáveis, validação adicional, limitação de tentativas de login, política de expiração/renovação de tokens, logs protegidos e backups.
- O perfil está no JWT; alterações de perfil só terão efeito em novos tokens até sua expiração. Em produção, considere consultar permissões atuais no banco ou implementar revogação de tokens.

## Estrutura de pastas

```text
api-autenticacao-rbac/
├── docs/
│   ├── banco-de-dados.md
│   ├── rotas-api.md
│   └── diagramas.md
├── scripts/
│   └── create-admin.js
├── src/
│   ├── config/
│   │   ├── database.js
│   │   └── swagger.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── user.controller.js
│   ├── errors/
│   │   └── app-error.js
│   ├── middlewares/
│   │   ├── auth.js
│   │   └── error-handler.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── user.routes.js
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Publicar no GitHub

Crie um repositório público chamado `api-autenticacao-rbac` e execute na pasta do projeto:

```bash
git init
git add .
git commit -m "feat: adicionar autenticacao JWT e controle RBAC"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/api-autenticacao-rbac.git
git push -u origin main
```

Substitua `SEU-USUARIO` pelo seu usuário do GitHub. **Não envie o arquivo `.env`, senhas reais, tokens ou o banco de dados com dados pessoais.** Inclua o link real do repositório na entrega.
