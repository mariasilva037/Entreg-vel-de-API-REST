# Documentação das Rotas da API

Base local: `http://localhost:3000`

| Método | Rota | Autenticação | Perfil | Finalidade |
|---|---|---|---|---|
| POST | `/register` | Não | Público | Cadastrar usuário comum |
| POST | `/login` | Não | Público | Validar credenciais e emitir JWT |
| GET | `/perfil` | Bearer JWT | Comum ou admin | Consultar o próprio perfil |
| GET | `/usuarios` | Bearer JWT | Admin | Listar usuários |
| DELETE | `/usuarios/:id` | Bearer JWT | Admin | Excluir usuário |
| GET | `/api-docs` | Não | Público | Abrir Swagger UI |

## POST /register

Entrada:
```json
{ "nome": "Ana Souza", "email": "ana@email.com", "senha": "SenhaForte123!" }
```
Sucesso: `201 Created`. Cria sempre perfil `comum`; não aceita perfil enviado pelo cliente.

## POST /login

Entrada:
```json
{ "email": "ana@email.com", "senha": "SenhaForte123!" }
```
Sucesso: `200 OK`, contendo token, tipo Bearer, validade e dados públicos do usuário. Credenciais inválidas: `401 Unauthorized`.

## GET /perfil

Cabeçalho:
```http
Authorization: Bearer SEU_TOKEN
```
Sucesso: `200 OK`. Token ausente, inválido ou expirado: `401 Unauthorized`.

## GET /usuarios

Requer token de usuário `admin`. Sucesso: `200 OK`. Usuário autenticado sem perfil admin: `403 Forbidden`.

## DELETE /usuarios/:id

Exemplo: `DELETE /usuarios/12`. Requer perfil `admin`. Sucesso: `200 OK`; ID inexistente: `404 Not Found`; falta de permissão: `403 Forbidden`.

## Códigos HTTP

- `200`: operação concluída.
- `201`: usuário criado.
- `400`: dados de entrada inválidos.
- `401`: autenticação ausente ou inválida.
- `403`: usuário autenticado sem autorização.
- `404`: rota ou usuário não encontrado.
- `409`: e-mail já cadastrado.
- `500`: erro interno genérico.

## Contrato de segurança

Nunca enviar `senha` ou `senha_hash` nas respostas. Nunca colocar o segredo JWT no repositório. Em produção, utilizar HTTPS.
