# Diagramas do Sistema

Os diagramas abaixo estão em Mermaid. O GitHub renderiza blocos Mermaid diretamente em arquivos Markdown. Também podem ser copiados para o Mermaid Live Editor para exportação como PNG ou SVG.

## 1. Diagrama de Caso de Uso

```mermaid
flowchart LR
    visitante([Visitante])
    comum([Usuário comum])
    admin([Administrador])

    UC1((Cadastrar-se))
    UC2((Realizar login))
    UC3((Consultar próprio perfil))
    UC4((Listar usuários))
    UC5((Excluir usuário))
    UC6((Consultar documentação))

    visitante --> UC1
    visitante --> UC2
    visitante --> UC6
    comum --> UC3
    admin --> UC3
    admin --> UC4
    admin --> UC5
```

## 2. Diagrama de Classes

```mermaid
classDiagram
    class Usuario {
      +int id
      +string nome
      +string email
      +string senha_hash
      +Perfil perfil
      +datetime criado_em
    }

    class Perfil {
      <<enumeration>>
      COMUM
      ADMIN
    }

    class AuthController {
      +register(req, res, next)
      +login(req, res, next)
    }

    class UserController {
      +getProfile(req, res, next)
      +listUsers(req, res, next)
      +deleteUser(req, res, next)
    }

    class AuthMiddleware {
      +authenticateToken(req, res, next)
      +authorizeRoles(roles)
    }

    class Database {
      +createUser()
      +findByEmail()
      +findById()
      +listUsers()
      +deleteUser()
    }

    Usuario --> Perfil
    AuthController --> Database
    UserController --> Database
    UserController ..> AuthMiddleware
```

## 3. Diagrama de Atividade — Login e acesso protegido

```mermaid
flowchart TD
    A([Início]) --> B[Cliente envia e-mail e senha]
    B --> C[API busca usuário pelo e-mail]
    C --> D{Usuário existe?}
    D -- Não --> E[Responder 401]
    D -- Sim --> F[Comparar senha com hash Bcrypt]
    F --> G{Senha confere?}
    G -- Não --> E
    G -- Sim --> H[Gerar JWT com ID e perfil]
    H --> I[Retornar token ao cliente]
    I --> J[Cliente chama rota protegida com Bearer token]
    J --> K[Middleware valida assinatura e expiração]
    K --> L{Token válido?}
    L -- Não --> M[Responder 401]
    L -- Sim --> N{Rota exige admin?}
    N -- Não --> O[Executar controlador]
    N -- Sim --> P{Perfil é admin?}
    P -- Não --> Q[Responder 403]
    P -- Sim --> O
    O --> R[Retornar resposta]
    E --> S([Fim])
    M --> S
    Q --> S
    R --> S
```

## 4. Descrição dos fluxos

- **Cadastro:** o visitante envia nome, e-mail e senha; a API valida os dados, gera o hash e salva o usuário com perfil comum.
- **Login:** a API localiza o e-mail, compara a senha informada com o hash e emite JWT quando as credenciais são válidas.
- **Acesso autenticado:** o middleware valida o token e disponibiliza ID e perfil para a requisição.
- **Autorização:** rotas administrativas verificam se o perfil é admin; caso contrário, retornam 403.
