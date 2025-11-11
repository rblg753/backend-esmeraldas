import Manga from '../models/manga.js';
import mongoose from 'mongoose';

// GET todos los mangas
export const getAllMangas = async (req, res) => {
  console.log('Obtiene todos los mangas');
  try {
    const mangas = await Manga.find({}, { __v: 0 });
    if (mangas.length === 0) {
      return res.status(404).json({ msg: 'No se encontraron mangas' });
    }
    return res.status(200).json({ mangas });
  } catch (error) {
    return res.status(500).json({ msg: 'Error al obtener los mangas' });
  }
};

// GET por ID
export const getMangaById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const manga = await Manga.findById(id);
    if (!manga) {
      return res.status(404).json({ error: 'Manga no encontrado' });
    }
    res.status(200).json(manga);
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// POST
export const createManga = async (req, res) => {
  const manga = new Manga(req.body);

  try {
    await manga.validate();
    const saved = await manga.save();
    res.status(201).json(saved);
  } catch (error) {
    const mensajes = Object.values(error.errors).map(err => err.message);
    res.status(400).json({ errores: mensajes });
  }
};

// PUT
export const updateManga = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const actualizado = await Manga.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!actualizado) {
      return res.status(404).json({ error: 'Manga no encontrado' });
    }

    res.status(200).json(actualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar' });
  }
};

// DELETE
export const deleteManga = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const eliminado = await Manga.findByIdAndDelete(id);
    if (!eliminado) {
      return res.status(404).json({ error: 'Manga no encontrado' });
    }
    res.status(200).json({ mensaje: 'Manga eliminado', eliminado });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar' });
  }
};
