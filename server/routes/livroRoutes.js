// server/routes/livroRoutes.js

import express from 'express';

import {
  listarLivros,
  obterLivro,
  criarLivro,
  atualizarLivro,
  deletarLivro
} from '../controllers/livroController.js';

const router = express.Router();

router.get('/listarLivro', listarLivros);

router.get('/listaId/:id', obterLivro);

router.post('/criarLivro', criarLivro);

router.put('/:id', atualizarLivro);

router.delete('/:id', deletarLivro);

// Rota inválida
router.use((req, res) => {
  res.status(404).json({
    erro: 'Subrota de /livros não encontrada',
    caminho: req.originalUrl
  });
});

export default router;