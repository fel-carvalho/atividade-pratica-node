// server/models/Livro.js

import mongoose from 'mongoose';

const livroSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true
  },

  autor: {
    type: String,
    required: true
  },

  genero: {
    type: String,
    required: true
  },

  ano: {
    type: Number,
    required: true
  }
});

export default mongoose.model('Livro', livroSchema);