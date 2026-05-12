// server/controllers/categoriaController.js

import Categoria from '../models/Categoria.js';


export const listarCategorias = async (req, res) => {
  const categorias = await Categoria.find();
  res.json(categorias);
};


export const criarCategoria = async (req, res) => {
  const { nome, descricao } = req.body;

  const nova = new Categoria({
    nome,
    descricao
  });

  await nova.save();

  res.status(201).json(nova);
};


export const obterCategoria = async (req, res) => {
  const categoria = await Categoria.findById(req.params.id);

  if (!categoria) {
    return res.status(404).json({
      erro: 'Categoria não encontrada'
    });
  }

  res.json(categoria);
};


export const atualizarCategoria = async (req, res) => {
  const { nome, descricao } = req.body;

  const categoria = await Categoria.findByIdAndUpdate(
    req.params.id,
    {
      nome,
      descricao
    },
    { new: true }
  );

  res.json(categoria);
};


export const deletarCategoria = async (req, res) => {
  await Categoria.findByIdAndDelete(req.params.id);

  res.status(204).end();
};