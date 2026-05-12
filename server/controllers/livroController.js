// server/controllers/livroController.js

import Livro from '../models/Livro.js';


export const listarLivros = async (req, res) => {
  const livros = await Livro.find();
  res.json(livros);
};


export const criarLivro = async (req, res) => {
  const { titulo, autor, genero, ano } = req.body;

  const novo = new Livro({
    titulo,
    autor,
    genero,
    ano
  });

  await novo.save();

  res.status(201).json(novo);
};


export const obterLivro = async (req, res) => {
  const livro = await Livro.findById(req.params.id);

  if (!livro) {
    return res.status(404).json({
      erro: 'Livro não encontrado'
    });
  }

  res.json(livro);
};


export const atualizarLivro = async (req, res) => {
  const { titulo, autor, genero, ano } = req.body;

  const livro = await Livro.findByIdAndUpdate(
    req.params.id,
    {
      titulo,
      autor,
      genero,
      ano
    },
    { new: true }
  );

  res.json(livro);
};


export const deletarLivro = async (req, res) => {
  await Livro.findByIdAndDelete(req.params.id);

  res.status(204).end();
};