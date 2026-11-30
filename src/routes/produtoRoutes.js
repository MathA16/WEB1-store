import { Router } from "express";

import {
  buscarProdutos,
  buscarProdutoPorId,
  salvarProduto,
  atualizarProdutoCompleto,
  atualizarProdutoParcial,
} from "../controllers/produtoController.js";

const router = Router();

router.get("/", buscarProdutos);
router.get("/:id", buscarProdutoPorId);
router.post("/", salvarProduto);
router.put("/:id", atualizarProdutoCompleto);
router.patch("/:id", atualizarProdutoParcial);

export default router;