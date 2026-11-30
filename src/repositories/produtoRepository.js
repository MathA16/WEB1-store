import { db } from "../prisma/db.ts";

async function buscarTodosProdutos() {
  return await db.orm.public.Produto.all();
}

async function buscarPorId(id) {
  return await db.orm.public.Produto
    .whereUnique({ id })
    .first();
}

async function cadastrarProduto(dadosProduto) {
  return await db.orm.public.Produto.create({
    nome: dadosProduto.nome,
    preco: Number(dadosProduto.preco).toFixed(2),
    categoria: dadosProduto.categoria,
  });
}

async function atualizarProduto(id, dadosProduto) {
  const dadosAtualizacao = { ...dadosProduto };

  if (dadosAtualizacao.preco !== undefined) {
    dadosAtualizacao.preco = Number(dadosAtualizacao.preco).toFixed(2);
  }

  return await db.orm.public.Produto
    .where({ id })
    .update(dadosAtualizacao);
}

async function excluirProduto(id) {
  return await db.orm.public.Produto
    .where({ id })
    .delete();
}

export {
  buscarTodosProdutos,
  buscarPorId,
  cadastrarProduto,
  atualizarProduto,
  excluirProduto
};