// routes/ejemplo.routes.js
import { Router } from 'express';
import {
  getAllEjemplos,
  getEjemploById,
  createEjemplo,
  updateEjemplo,
  deleteEjemplo
} from '../controllers/ejemplo.controller.js';

const ejemplo = Router();

// Obtener todos los ejemplos
ejemplo.get('/', getAllEjemplos);

// Obtener un ejemplo por ID
ejemplo.get('/:id', getEjemploById);

// Crear un nuevo ejemplo
ejemplo.post('/', createEjemplo);

// Actualizar un ejemplo por ID
ejemplo.put('/:id', updateEjemplo);

// Eliminar un ejemplo por ID
ejemplo.delete('/:id', deleteEjemplo);

export default ejemplo;
