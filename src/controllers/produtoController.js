import {
  buscarTodosProdutos,
  buscarPorId,
  cadastrarProduto,
  atualizarProduto,
  excluirProduto
} from "../repositories/produtoRepository.js";

function formatarProduto(produto) {
  if (!produto) return produto;

  return {
    ...produto,
    preco: Number(produto.preco),
  };
}

async function buscarProdutos(req, res) {
  const { categoria, busca } = req.query;

  // TODO 1: verificar se os parâmetros recebidos são strings.
  if (categoria && typeof categoria !== "string" || busca && typeof busca !== "string") {
    return res.status(400).json({
      erro: "Parâmetros de consulta inválidos.",
    });
  }

  const filtros = {
    categoria: categoria ? categoria.trim() : undefined,
    busca: busca ? busca.trim() : undefined,
  };
  // TODO 2: normalizar os valores, removendo espaços desnecessários.
  const filtrosNormalizados = {
    categoria: filtros.categoria ? filtros.categoria.trim() : undefined,
    busca: filtros.busca ? filtros.busca.trim() : undefined,
  };
  // TODO 3: encaminhar os filtros ao Repository.
  

  const produtos = await buscarTodosProdutos(filtros);

  return res.json(produtos.map(formatarProduto));
}

async function buscarProdutoPorId(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      erro: "ID inválido.",
    });
  }

  const produto = await buscarPorId(id);

  if (!produto) {
    return res.status(404).json({
      erro: "Produto não encontrado.",
    });
  }

  return res.json(formatarProduto(produto));
}

async function salvarProduto(req, res) {
  const { nome, preco, categoria } = req.body;

  if (
    typeof nome !== "string" ||
    nome.trim() === "" ||
    typeof preco !== "number" ||
    !Number.isFinite(preco) ||
    preco < 0 ||
    typeof categoria !== "string" ||
    categoria.trim() === ""
  ) {
    return res.status(422).json({
      erro: "Dados inválidos!",
    });
  }

  const dadosProduto = {
    nome: nome.trim(),
    preco,
    categoria: categoria.trim(),
  };

  const produtoCriado = await cadastrarProduto(dadosProduto);

  return res.status(201).json(formatarProduto(produtoCriado));
}

async function atualizarProdutoCompleto(req, res) {
  const id = Number(req.params.id);

  // TODO 1: validar se o ID é um número inteiro positivo.
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      erro: "ID inválido.",
    });
  }

  const { nome, preco, categoria } = req.body;

  // TODO 2: validar se todos os campos foram informados.
  if (
    typeof nome !== "string" ||
    nome.trim() === "" ||
    typeof preco !== "number" ||
    !Number.isFinite(preco) ||
    preco < 0 ||
    typeof categoria !== "string" ||
    categoria.trim() === ""
  ) {
    return res.status(422).json({
      erro: "Dados inválidos!",
    });
  }
  // TODO 3: validar os tipos e os valores dos campos.
  if (
    typeof nome !== "string" ||
    nome.trim() === "" ||
    typeof preco !== "number" ||
    !Number.isFinite(preco) ||
    preco < 0 ||
    typeof categoria !== "string" ||
    categoria.trim() === ""
  ) {
    return res.status(422).json({
      erro: "Dados inválidos!",
    });
  }
  // TODO 4: preparar o objeto com os dados validados.
  const dadosProduto = {
    nome: nome.trim(),
    preco,
    categoria: categoria.trim(),
  };

  const produtoAtualizado = await atualizarProduto(
    id,
    dadosProduto
  );

  // TODO 5: verificar se o produto foi encontrado.
  if (!produtoAtualizado) {
    return res.status(404).json({
      erro: "Produto não encontrado.",
    });
  }
  // TODO 6: retornar o produto atualizado.
  return res.json(formatarProduto(produtoAtualizado));
}

async function atualizarProdutoParcial(req, res) {
  const id = Number(req.params.id);

  // TODO 1: validar se o ID é um número inteiro positivo.
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      erro: "ID inválido.",
    });
  }

  const dadosProduto = req.body;

  // TODO 2: verificar se o corpo é um objeto válido.
  if (
    typeof dadosProduto !== "object" ||
    dadosProduto === null ||
    Array.isArray(dadosProduto)
  ) {
    return res.status(400).json({
      erro: "Corpo da requisição inválido.",
    });
  }
  // TODO 3: verificar se pelo menos um campo foi informado.
  if (
    !("nome" in dadosProduto) &&
    !("preco" in dadosProduto) &&
    !("categoria" in dadosProduto)
  ) {
    return res.status(422).json({
      erro: "Nenhum campo para atualização informado.",
    });
  }
  // TODO 4: verificar se os campos enviados são permitidos.
  const camposPermitidos = ["nome", "preco", "categoria"];
  const camposInvalidos = Object.keys(dadosProduto).filter(
    (campo) => !camposPermitidos.includes(campo)
  );

  if (camposInvalidos.length > 0) {
    return res.status(422).json({
      erro: `Campos inválidos para atualização: ${camposInvalidos.join(", ")}`,
    });
  }
  // TODO 5: validar somente os campos recebidos.
  if ("nome" in dadosProduto) {
    if (
      typeof dadosProduto.nome !== "string" ||
      dadosProduto.nome.trim() === ""
    ) {
      return res.status(422).json({
        erro: "Campo 'nome' inválido.",
      });
    }
    dadosProduto.nome = dadosProduto.nome.trim();
  }

  if ("preco" in dadosProduto) {
    if (
      typeof dadosProduto.preco !== "number" ||
      !Number.isFinite(dadosProduto.preco) ||
      dadosProduto.preco < 0
    ) {
      return res.status(422).json({
        erro: "Campo 'preco' inválido.",
      });
    }
  }

  if ("categoria" in dadosProduto) {
    if (
      typeof dadosProduto.categoria !== "string" ||
      dadosProduto.categoria.trim() === ""
    ) {
      return res.status(422).json({
        erro: "Campo 'categoria' inválido.",
      });
    }
    dadosProduto.categoria = dadosProduto.categoria.trim();
  }
  // TODO 6: preparar os dados para atualização.
  const dadosAtualizacao = { ...dadosProduto };

  if (dadosAtualizacao.preco !== undefined) {
    dadosAtualizacao.preco = Number(dadosAtualizacao.preco).toFixed(2);
  }

  const produtoAtualizado = await atualizarProduto(
    id,
    dadosProduto
  );

  // TODO 7: verificar se o produto foi encontrado.
  if (!produtoAtualizado) {
    return res.status(404).json({
      erro: "Produto não encontrado.",
    });
  }
  // TODO 8: retornar o produto atualizado.
  return res.json(formatarProduto(produtoAtualizado));
}

async function excluirProdutoController(req, res) {
  const id = Number(req.params.id);

  // TODO 1: validar se o ID é um número inteiro positivo.
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      erro: "ID inválido.",
    });
  }

  const produtoExcluido = await excluirProduto(id);

  // TODO 2: verificar se o produto foi encontrado.
  if (!produtoExcluido) {
    return res.status(404).json({
      erro: "Produto não encontrado.",
    });
  }
  // TODO 3: retornar a resposta adequada para exclusão realizada.
  return res.status(204).send();
}

export {
  buscarProdutos,
  buscarProdutoPorId,
  salvarProduto,
  atualizarProdutoCompleto,
  atualizarProdutoParcial,
  excluirProdutoController
};