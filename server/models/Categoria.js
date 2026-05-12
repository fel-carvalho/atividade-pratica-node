// server/models/Categoria.js

import mongoose from 'mongoose';

const categoriaSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true
  },

  descricao: {
    type: String,
    required: true
  }
});

export default mongoose.model('Categoria', categoriaSchema);