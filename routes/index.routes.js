import { Router } from 'express';
import mangaRoutes from './manga.routes.js';

const router = Router();
router.use('/mangas', mangaRoutes);

export default router;
