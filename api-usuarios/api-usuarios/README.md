# API de Usuários — Validação e Tratamento Global de Erros

API REST desenvolvida com Node.js, Express e Zod para demonstrar validação de dados, tratamento global de exceções e padronização de respostas de erro.

## Tecnologias

- Node.js
- Express
- Zod
- JavaScript

## Requisitos

- Node.js 18 ou superior
- npm

## Como executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/SEU-USUARIO/api-usuarios.git
   ```
2. Entre na pasta:
   ```bash
   cd api-usuarios
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor:
   ```bash
   npm run dev
   ```

A API ficará disponível em `http://localhost:3000`.

## Rotas

### `POST /usuarios`

Cadastra um usuário. Exemplo de corpo JSON:

```json
{
  "nome": "Ana Souza",
  "email": "ana@email.com",
  "idade": 22
}
```

Resposta de sucesso: HTTP `201 Created`.

Os campos `nome`, `email` e `idade` são obrigatórios. O nome deve ter pelo menos 2 caracteres, o e-mail deve possuir formato válido e a idade deve ser um inteiro maior que zero. Campos extras são rejeitados.

## Exemplos de erros

### Validação — HTTP 400

```json
{
  "status": 400,
  "error": "VALIDATION_ERROR",
  "message": "Os dados fornecidos são inválidos.",
  "details": [
    {
      "field": "email",
      "message": "O formato do e-mail está incorreto."
    }
  ],
  "timestamp": "2026-12-12T17:00:00.000Z"
}
```

### JSON inválido — HTTP 400

Ocorre quando o corpo da requisição não contém JSON válido. O código de erro é `INVALID_JSON`.

### Rota inexistente — HTTP 404

O código de erro é `ROUTE_NOT_FOUND`.

### Usuário duplicado — HTTP 409

O código de erro é `USER_ALREADY_EXISTS`, quando já existe um cadastro com o mesmo e-mail.

### Erro interno — HTTP 500

A resposta é genérica e não revela detalhes internos. O stack trace é registrado apenas no terminal do servidor.

## Como testar no Postman ou Insomnia

1. Envie um `POST` para `http://localhost:3000/usuarios`.
2. Selecione `Body` → `raw` → `JSON`.
3. Teste um cadastro válido.
4. Teste um e-mail inválido, idade zero e campo obrigatório ausente.
5. Envie novamente o mesmo e-mail para testar o HTTP 409.
6. Acesse uma rota inexistente para testar o HTTP 404.
7. Envie um JSON malformado para testar o HTTP 400 `INVALID_JSON`.

## Estrutura do projeto

```text
api-usuarios/
├── src/
│   ├── controllers/
│   │   └── usuarios.controller.js
│   ├── errors/
│   │   └── app-error.js
│   ├── middlewares/
│   │   └── error-handler.js
│   ├── routes/
│   │   └── usuarios.routes.js
│   ├── schemas/
│   │   └── usuario.schema.js
│   ├── app.js
│   └── server.js
├── .gitignore
├── package.json
└── README.md
```

## Reflexão

### 1. Por que expor o stack trace ao usuário final é uma falha grave de segurança?

O stack trace apresenta informações técnicas sobre a execução interna da aplicação. Ele pode revelar caminhos de arquivos e pastas, nomes de bibliotecas, versões, trechos da arquitetura e detalhes sobre como o servidor processa as requisições. Essas informações podem ajudar pessoas mal-intencionadas a identificar tecnologias utilizadas e possíveis vulnerabilidades. Por isso, o stack trace deve ficar restrito aos logs internos, acessíveis somente à equipe responsável. Para o usuário final, a API deve retornar uma mensagem genérica, sem expor detalhes da implementação.

### 2. Como um padrão consistente de mensagens de erro ajuda o frontend?

Um formato padronizado permite que o frontend identifique automaticamente o tipo de falha por meio do status HTTP e do campo `error`. O campo `message` pode ser apresentado ao usuário, enquanto `details` permite associar erros específicos aos campos de um formulário. Assim, o frontend não precisa adivinhar o formato de cada resposta ou criar tratamentos diferentes para cada rota. Isso torna a integração mais previsível, facilita a manutenção e melhora a experiência do usuário.

## Observações

Este projeto utiliza armazenamento em memória para manter o exemplo simples e focado na atividade. Portanto, os usuários cadastrados são perdidos quando o servidor é reiniciado. Em um projeto de produção, os dados devem ser persistidos em um banco de dados e as regras de unicidade também devem ser garantidas nele.

## Publicação no GitHub

Crie um repositório público chamado `api-usuarios` no GitHub e execute:

```bash
git init
git add .
git commit -m "feat: API com validacao e tratamento global de erros"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/api-usuarios.git
git push -u origin main
```

Depois, substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub e inclua o link real do repositório na entrega.
