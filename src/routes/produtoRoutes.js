import { Router } from "express";

import {
  buscarProdutos,
  buscarProdutoPorId,
  salvarProduto,
  atualizarProdutoCompleto,
  atualizarProdutoParcial,
  excluirProdutoController
} from "../controllers/produtoController.js";

const router = Router();

router.get("/", buscarProdutos);
router.get("/:id", buscarProdutoPorId);
router.post("/", salvarProduto);
router.put("/:id", atualizarProdutoCompleto);
router.patch("/:id", atualizarProdutoParcial);
router.delete("/:id", excluirProdutoController);

export default router;