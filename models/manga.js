import mongoose from 'mongoose';

const mangaSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  autor: { type: String, required: true },
  genero: { type: [String], required: true },
  volumenes: { type: Number, required: true },
  precio: { type: Number, required: true },
  stock: { type: Number, required: true },
  imagen: { type: String },
  descripcion: { type: String }
}, { timestamps: true });

export default mongoose.model('Manga', mangaSchema);
