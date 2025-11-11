// routes/manga.routes.js
import { Router } from 'express';
import {
  getAllMangas,
  getMangaById,
  createManga,
  updateManga,
  deleteManga
} from '../controllers/manga.controller.js';

const router = Router();

router.get('/', getAllMangas);
router.get('/:id', getMangaById);
router.post('/', createManga);
router.put('/:id', updateManga);
router.delete('/:id', deleteManga);

export default router;
