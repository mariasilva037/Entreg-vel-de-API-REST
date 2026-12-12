const produtos = require("../data/produtos");

const CAMPOS_ORDENACAO = ["id", "nome", "categoria", "preco", "ativo"];

function inteiroPositivo(valor, padrao, nome) {
  if (valor === undefined) return padrao;
  if (!/^\\d+$/.test(String(valor)) || Number(valor) < 1) {
    const erro = new Error(`O parâmetro ${nome} deve ser um inteiro maior que zero.`);
    erro.status = 400;
    throw erro;
  }
  return Number(valor);
}

function listarProdutos(req, res, next) {
  try {
    const page = inteiroPositivo(req.query.page, 1, "page");
    const requestedLimit = inteiroPositivo(req.query.limit, 5, "limit");
    const limit = Math.min(requestedLimit, 100);

    const sort = req.query.sort || "id";
    const order = (req.query.order || "asc").toLowerCase();

    if (!CAMPOS_ORDENACAO.includes(sort)) {
      return res.status(400).json({
        error: "INVALID_SORT_FIELD",
        message: `Ordenação inválida. Use: ${CAMPOS_ORDENACAO.join(", ")}.`
      });
    }
    if (!["asc", "desc"].includes(order)) {
      return res.status(400).json({
        error: "INVALID_ORDER",
        message: "O parâmetro order deve ser asc ou desc."
      });
    }

    let resultado = [...produtos];

    // Filtros exatos
    if (req.query.categoria) {
      resultado = resultado.filter(p =>
        p.categoria.toLowerCase() === String(req.query.categoria).toLowerCase()
      );
    }

    if (req.query.ativo !== undefined) {
      const ativo = String(req.query.ativo).toLowerCase();
      if (!["true", "false"].includes(ativo)) {
        return res.status(400).json({
          error: "INVALID_FILTER",
          message: "O parâmetro ativo deve ser true ou false."
        });
      }
      resultado = resultado.filter(p => p.ativo === (ativo === "true"));
    }

    // Busca textual simples pelo nome
    if (req.query.search) {
      const termo = String(req.query.search).toLowerCase();
      resultado = resultado.filter(p => p.nome.toLowerCase().includes(termo));
    }

    // Filtros de intervalo de preço
    const minPrice = req.query.minPrice === undefined ? null : Number(req.query.minPrice);
    const maxPrice = req.query.maxPrice === undefined ? null : Number(req.query.maxPrice);

    if ((minPrice !== null && (!Number.isFinite(minPrice) || minPrice < 0)) ||
        (maxPrice !== null && (!Number.isFinite(maxPrice) || maxPrice < 0))) {
      return res.status(400).json({
        error: "INVALID_PRICE_RANGE",
        message: "minPrice e maxPrice devem ser números maiores ou iguais a zero."
      });
    }
    if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
      return res.status(400).json({
        error: "INVALID_PRICE_RANGE",
        message: "minPrice não pode ser maior que maxPrice."
      });
    }
    if (minPrice !== null) resultado = resultado.filter(p => p.preco >= minPrice);
    if (maxPrice !== null) resultado = resultado.filter(p => p.preco <= maxPrice);

    // Ordenação dinâmica com desempate pelo id
    resultado.sort((a, b) => {
      let comparison;
      if (typeof a[sort] === "string") {
        comparison = a[sort].localeCompare(b[sort], "pt-BR");
      } else {
        comparison = a[sort] === b[sort] ? 0 : (a[sort] < b[sort] ? -1 : 1);
      }
      if (comparison === 0) comparison = a.id - b.id;
      return order === "desc" ? -comparison : comparison;
    });

    const totalItems = resultado.length;
    const totalPages = Math.ceil(totalItems / limit);
    const offset = (page - 1) * limit;
    const data = resultado.slice(offset, offset + limit);

    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(req.query)) {
      if (!["page", "limit"].includes(key)) query.set(key, value);
    }
    query.set("limit", String(limit));

    function pageUrl(pageNumber) {
      const params = new URLSearchParams(query);
      params.set("page", String(pageNumber));
      return `${req.baseUrl}?${params.toString()}`;
    }

    res.json({
      data,
      meta: {
        totalItems,
        itemsPerPage: limit,
        currentPage: page,
        totalPages,
        links: {
          first: totalPages > 0 ? pageUrl(1) : null,
          prev: page > 1 && page <= totalPages ? pageUrl(page - 1) : null,
          next: page < totalPages ? pageUrl(page + 1) : null,
          last: totalPages > 0 ? pageUrl(totalPages) : null
        }
      }
    });
  } catch (error) {
    if (error.status === 400) {
      return res.status(400).json({
        error: "INVALID_QUERY_PARAMETER",
        message: error.message
      });
    }
    next(error);
  }
}

module.exports = { listarProdutos };