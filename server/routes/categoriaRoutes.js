// server/routes/categoriaRoutes.js

import express from 'express';

import {
  listarCategorias,
  obterCategoria,
  criarCategoria,
  atualizarCategoria,
  deletarCategoria
} from '../controllers/categoriaController.js';

const router = express.Router();

router.get('/listarCategoria', listarCategorias);

router.get('/listaId/:id', obterCategoria);

router.post('/criarCategoria', criarCategoria);

router.put('/:id', atualizarCategoria);

router.delete('/:id', deletarCategoria);

// Rota inválida
router.use((req, res) => {
  res.status(404).json({
    erro: 'Subrota de /categorias não encontrada',
    caminho: req.originalUrl
  });
});

export default router;