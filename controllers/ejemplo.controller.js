import Ejemplo from '../models/ejemplo.model.js';
import mongoose from 'mongoose';

// GET todos los ejemplos
export const getAllEjemplos = async (req, res) => {
  console.log('Obtiene todos los ejemplos');
  try {
    const ejemplos = await Ejemplo.find({}, { __v: 0 });
    if (ejemplos.length === 0) {
      return res.status(404).json({ msg: 'No se encontraron ejemplos' });
    }
    return res.status(200).json({ ejemplos });
  } catch (error) {
    return res.status(500).json({ msg: 'Error al obtener los ejemplos' });
  }
};

// GET por ID
export const getEjemploById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const ejemplo = await Ejemplo.findById(id);
    if (!ejemplo) {
      return res.status(404).json({ error: 'Ejemplo no encontrado' });
    }
    res.status(200).json(ejemplo);
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// POST
export const createEjemplo = async (req, res) => {
  const ejemplo = new Ejemplo(req.body);

  try {
    await ejemplo.validate();
    const saved = await ejemplo.save();
    res.status(201).json(saved);
  } catch (error) {
    const mensajes = Object.values(error.errors).map(err => err.message);
    res.status(400).json({ errores: mensajes });
  }
};

// PUT
export const updateEjemplo = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const actualizado = await Ejemplo.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!actualizado) {
      return res.status(404).json({ error: 'Ejemplo no encontrado' });
    }

    res.status(200).json(actualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar' });
  }
};

// DELETE
export const deleteEjemplo = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const eliminado = await Ejemplo.findByIdAndDelete(id);
    if (!eliminado) {
      return res.status(404).json({ error: 'Ejemplo no encontrado' });
    }
    res.status(200).json({ mensaje: 'Ejemplo eliminado', eliminado });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar' });
  }
};
