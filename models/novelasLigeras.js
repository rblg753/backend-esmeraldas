// models/NovelaLigera.js
const mongoose = require('mongoose');

const NovelaLigeraSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  autor: String,
  genero: [String],
  volumenes: Number,
  precio: Number,
  stock: Number,
  imagen: String,
  descripcion: String
});

module.exports = mongoose.model('NovelaLigera', NovelaLigeraSchema);
