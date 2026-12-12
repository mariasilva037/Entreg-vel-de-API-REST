# API de Produtos — Paginação, Filtros e Ordenação

API REST desenvolvida com Node.js e Express para demonstrar paginação por `page` e `limit`, filtros, ordenação dinâmica, metadados e links HATEOAS.

## Requisitos

- Node.js 18 ou superior
- npm

## Instalação e execução

```bash
git clone https://github.com/SEU-USUARIO/api-produtos-paginacao.git
cd api-produtos-paginacao
npm install
npm run dev
```

Servidor: `http://localhost:3000`.

## Endpoint

### `GET /produtos`

Todos os parâmetros são opcionais:

| Parâmetro | Descrição | Exemplo |
|---|---|---|
| `page` | Página solicitada (padrão 1) | `page=2` |
| `limit` | Itens por página (padrão 5, máximo 100) | `limit=5` |
| `sort` | Campo para ordenar: id, nome, categoria, preco ou ativo | `sort=preco` |
| `order` | Direção: asc ou desc | `order=desc` |
| `categoria` | Filtra pela categoria | `categoria=eletronicos` |
| `ativo` | Filtra por disponibilidade | `ativo=true` |
| `search` | Busca parcial no nome | `search=note` |
| `minPrice` | Preço mínimo | `minPrice=100` |
| `maxPrice` | Preço máximo | `maxPrice=500` |

Exemplo combinado:

```http
GET /produtos?page=1&limit=5&categoria=eletronicos&ativo=true&sort=preco&order=desc&minPrice=100&maxPrice=1000
```

## Exemplo de resposta

```json
{
  "data": [
    {
      "id": 7,
      "nome": "Monitor",
      "categoria": "eletronicos",
      "preco": 980,
      "ativo": true
    }
  ],
  "meta": {
    "totalItems": 1,
    "itemsPerPage": 5,
    "currentPage": 1,
    "totalPages": 1,
    "links": {
      "first": "/produtos?page=1&limit=5",
      "prev": null,
      "next": null,
      "last": "/produtos?page=1&limit=5"
    }
  }
}
```

Os links preservam os filtros e a ordenação usados na consulta. Quando não existe página anterior ou seguinte, o link correspondente é `null`. Se a consulta não encontrar registros, `data` será um array vazio e `totalPages` será zero.

## Testes no Postman ou Insomnia

1. Faça `GET http://localhost:3000/produtos`.
2. Teste paginação: `/produtos?page=2&limit=3`.
3. Teste ordenação: `/produtos?sort=preco&order=desc`.
4. Teste filtros: `/produtos?categoria=eletronicos&ativo=true`.
5. Teste intervalo: `/produtos?minPrice=100&maxPrice=500`.
6. Combine os parâmetros para verificar que filtros, ordenação e paginação funcionam juntos.
7. Teste parâmetros inválidos, como `?page=0`, `?order=sideways` e `?limit=999999`. O limite será restringido a 100.

## Estrutura do projeto

```text
api-produtos-paginacao/
├── src/
│   ├── controllers/
│   │   └── produtos.controller.js
│   ├── data/
│   │   └── produtos.js
│   ├── routes/
│   │   └── produtos.routes.js
│   ├── app.js
│   └── server.js
├── .gitignore
├── package.json
└── README.md
```

## Reflexão

### 1. Por que uma API não deve retornar todos os registros de uma vez?

Retornar todos os registros pode consumir muita memória do servidor e causar uma condição conhecida como *Out of Memory* (OOM), especialmente quando a base de dados cresce. Também aumenta o tráfego de rede, o tempo de resposta e o processamento exigido do servidor e do navegador. Em situações extremas, isso pode tornar o serviço lento ou indisponível. A paginação limita a quantidade de dados transferida em cada requisição e ajuda a manter o desempenho e a escalabilidade.

### 2. Como metadados consistentes ajudam o frontend?

Metadados previsíveis, como `totalItems`, `itemsPerPage`, `currentPage` e `totalPages`, permitem que o frontend saiba quantos registros existem e quais páginas estão disponíveis. Com isso, desenvolvedores podem criar componentes genéricos de paginação que funcionam em diferentes telas e endpoints, sem precisar deduzir informações ou implementar regras específicas para cada resposta. Os links HATEOAS também facilitam a navegação, pois a API informa os endereços das páginas relacionadas.

## Observações técnicas

Os dados deste projeto são fictícios e ficam em memória. Eles são reiniciados quando o servidor é reiniciado. A paginação usa `slice()` para simular o comportamento de `LIMIT` e `OFFSET`; em produção, filtros, ordenação e paginação devem ser executados diretamente no banco de dados. Para grandes volumes e páginas muito altas, considere cursor pagination.

## Publicação no GitHub

Crie um repositório público chamado `api-produtos-paginacao` e execute na pasta do projeto:

```bash
git init
git add .
git commit -m "feat: adicionar paginação filtros e ordenação"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/api-produtos-paginacao.git
git push -u origin main
```

Substitua `SEU-USUARIO` pelo seu usuário real do GitHub e inclua o link do repositório na entrega.
